<?php

require_once __DIR__ . DIRECTORY_SEPARATOR . '..' . DIRECTORY_SEPARATOR . 'autoload.php';

$config = new \App\Service\Config();
$templating = new \App\Service\Templating();
$router = new \App\Service\Router();

$action = $_REQUEST['action'] ?? null;

switch ($action) {

    // ==============================
    // POST CONTROLLER
    // ==============================
    case 'post-index':
    case null:
        $controller = new \App\Controller\PostController();
        $view = $controller->indexAction($templating, $router);
        break;

    case 'post-create':
        $controller = new \App\Controller\PostController();
        $view = $controller->createAction($_REQUEST['post'] ?? null, $templating, $router);
        break;

    case 'post-edit':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\PostController();
        $view = $controller->editAction($_REQUEST['id'], $_REQUEST['post'] ?? null, $templating, $router);
        break;

    case 'post-show':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\PostController();
        $view = $controller->showAction($_REQUEST['id'], $templating, $router);
        break;

    case 'post-delete':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\PostController();
        $view = $controller->deleteAction($_REQUEST['id'], $router);
        break;


    // ==============================
    // BOOK CONTROLLER  (NOWY MODEL)
    // ==============================
    case 'book-index':
        $controller = new \App\Controller\BookController();
        $view = $controller->indexAction($templating, $config);
        break;

    case 'book-show':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\BookController();
        $view = $controller->showAction($templating, $config, $_REQUEST['id']);
        break;

    case 'book-create':
        $controller = new \App\Controller\BookController();
        $view = $controller->createAction($templating, $config, $_REQUEST['book'] ?? null);
        break;

    case 'book-edit':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\BookController();
        $view = $controller->editAction(
            $templating,
            $config,
            $_REQUEST['id'],
            $_REQUEST['book'] ?? null
        );
        break;

    case 'book-delete':
        if (!$_REQUEST['id']) {
            break;
        }
        $controller = new \App\Controller\BookController();
        $controller->deleteAction($config, $_REQUEST['id']);
        $view = null;
        break;


    // ==============================
    // INFO PAGE
    // ==============================
    case 'info':
        $controller = new \App\Controller\InfoController();
        $view = $controller->infoAction();
        break;

    default:
        $view = 'Not found';
        break;
}

if ($view) {
    echo $view;
}
