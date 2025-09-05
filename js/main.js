/// <reference types="../@types/jquery" />
$(".openIcon").click(function() {
    $(".open").css("left" , "0")
})

$(".close").click(function(){
    $(".open").css("left" , "-270px")
})

$(".acc h3").click(function(){
    $(this).next().slideToggle()
    $(".acc div").not($(this).next()).slideUp()
})

$("textarea").keyup(function() {
    let myLength = $(this).val().length

    $("#num").text(
        300 - myLength <= 0 ? "your avilable character finished" : 300 - myLength
    )
})