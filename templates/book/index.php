<h1>Books</h1>

<a href="index.php?action=book-create">Add book</a>

<ul>
    <?php foreach ($books as $b): ?>
        <li>
            <a href="index.php?action=book-show&id=<?= $b['id'] ?>">
                <?= htmlspecialchars($b['title']) ?>
            </a>
            (<?= $b['author'] ?>, <?= $b['year'] ?>)
            <a href="index.php?action=book-edit&id=<?= $b['id'] ?>">edit</a>
            <a href="index.php?action=book-delete&id=<?= $b['id'] ?>">delete</a>
        </li>
    <?php endforeach; ?>
</ul>

