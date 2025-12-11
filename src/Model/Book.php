<?php

namespace App\Model;

use App\Service\Config;
use PDO;

class Book
{
    public static function all(Config $config)
    {
        $pdo = new PDO(
            $config->get('db_dsn'),
            $config->get('db_user'),
            $config->get('db_pass')
        );

        $stmt = $pdo->query("SELECT * FROM book");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public static function find(Config $config, $id)
    {
        $pdo = new PDO(
            $config->get('db_dsn'),
            $config->get('db_user'),
            $config->get('db_pass')
        );

        $stmt = $pdo->prepare("SELECT * FROM book WHERE id = ?");
        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public static function create(Config $config, $data)
    {
        $pdo = new PDO(
            $config->get('db_dsn'),
            $config->get('db_user'),
            $config->get('db_pass')
        );

        $stmt = $pdo->prepare("INSERT INTO book (title, author, year) VALUES (?, ?, ?)");
        $stmt->execute([
            $data['title'],
            $data['author'],
            $data['year']
        ]);
    }

    public static function update(Config $config, $id, $data)
    {
        $pdo = new PDO(
            $config->get('db_dsn'),
            $config->get('db_user'),
            $config->get('db_pass')
        );

        $stmt = $pdo->prepare("UPDATE book SET title = ?, author = ?, year = ? WHERE id = ?");
        $stmt->execute([
            $data['title'],
            $data['author'],
            $data['year'],
            $id
        ]);
    }

    public static function delete(Config $config, $id)
    {
        $pdo = new PDO(
            $config->get('db_dsn'),
            $config->get('db_user'),
            $config->get('db_pass')
        );

        $stmt = $pdo->prepare("DELETE FROM book WHERE id = ?");
        $stmt->execute([$id]);
    }
}
