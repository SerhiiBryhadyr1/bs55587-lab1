<h1>Edit book</h1>

<form method="post">
    <input type="text" name="book[title]" value="<?= $book['title'] ?>">
    <input type="text" name="book[author]" value="<?= $book['author'] ?>">
    <input type="number" name="book[year]" value="<?= $book['year'] ?>">
    <button type="submit">Save</button>
</form>

