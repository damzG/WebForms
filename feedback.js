
//JQuery
$(document).ready(function(){
    // Ensures DOM Content is fully loaded
    $('form').submit(function(e){
    e.preventDefault(); // prevent actual form submission
    let name = $('input[placeholder="Name"]').val();
    let email = $('input[placeholder="Email"]').val();
    let comment = $('#fb-comment').val();
    let rating = $('.rating .fa-star.selected').length;

    alert("Thank you " + name + "!\nRating: " + rating + "\nComment: " + comment);
});
});
