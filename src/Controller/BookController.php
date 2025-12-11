<?php

namespace App\Controller;

use App\Model\Book;
use App\Service\Config;
use App\Service\Templating;

class BookController
{
    public function indexAction(Templating $templating, Config $config)
    {
        $books = Book::all($config);
        return $templating->render('book/index.php', ['books' => $books]);
    }

    public function showAction(Templating $templating, Config $config, $id)
    {
        $book = Book::find($config, $id);
        return $templating->render('book/show.php', ['book' => $book]);
    }

    public function createAction(Templating $templating, Config $config, $request)
    {
        if ($request) {
            Book::create($config, $request);
            header('Location: index.php?action=book-index');
            exit;
        }

        return $templating->render('book/create.php');
    }

    public function editAction(Templating $templating, Config $config, $id, $request)
    {
        if ($request) {
            Book::update($config, $id, $request);
            header('Location: index.php?action=book-index');
            exit;
        }

        $book = Book::find($config, $id);
        return $templating->render('book/edit.php', ['book' => $book]);
    }

    public function deleteAction(Config $config, $id)
    {
        Book::delete($config, $id);
        header('Location: index.php?action=book-index');
        exit;
    }
}

