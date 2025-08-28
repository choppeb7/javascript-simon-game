// //assd $("h1").css("color", "red");
// $("html").on("keypress", function(event){
//     $("h1").text(event.key);
// });

// $("button").on("click", function(){
//     $("h1").addClass("cursiv");
// }
// );

// $("button").on("click", function(){
//     $("h1").slideToggle();// agrega y desagrega un class Style="display none"
// }
// ); 

green_audio = new Audio("/sounds/green.mp3");
blue_audio = new Audio("/sounds/blue.mp3");
red_audio = new Audio("/sounds/red.mp3");
yellow_audio = new Audio("/sounds/yellow.mp3");
wrong_audio = new Audio("/sounds/wrong.mp3")

 $(document).on("keypress", function () {
        $("h1").text("Level 1")
        var block = random_block();
        light_block(block);
        game_run_1st_level(block);
         });

function restart_game() {
    $(document).on("keypress", function () {
        $("h1").text("Level 1")
        var block = random_block();
        light_block(block);
        game_run_1st_level(block);
    });
}

function random_block() {
    x = Math.floor(Math.random() * 4) + 1;
    return x;
}

function light_block(block) {
    switch (block) {
        case 1:
            $("#green").fadeOut(100).fadeIn(100);
            green_audio.play();
            break;
        case 2:
            $("#red").fadeOut(100).fadeIn(100);
            red_audio.play();
            break;
        case 3:
            $("#yellow").fadeOut(100).fadeIn(100);
            yellow_audio.play();
            break;
        case 4:
            $("#blue").fadeOut(100).fadeIn(100);
            blue_audio.play();
            break;

    }
}

function game_run_1st_level(block) {
    var blocks_sequence = [];
    blocks_sequence.push(block);
    selected_blocks = [];
    $(".btn").on("click", function (event) {
        class_selected = $(event).attr("id");
        selected_number = block_number(class_selected);
        selected_blocks.push(selected_number);
        var i = 0;
        if (selected_blocks[i] !== blocks_sequence[i]) {
            $("h1").text("Game Over, Press Any Key to Restart");
            wrong_audio.play();
            restart_game();
        }
        else {
            $("h1").text("level 2");
            next_level(selected_blocks, blocks_sequence);
        }

    });

}


function block_number(class_selected) {
    switch (class_selected) {
        case "green":
            var y = 1;
            break;
        case "red":
            var y = 2;
            break;
        case "yellow":
            var y = 3;
            break;
        case "blue":
            var y = 4;
            break;
    }
    return y;
}

function next_level(x, y) {
    var y2 = random_block();
    light_block(y2);
    y.push(y2);
    list_selected = [];
    var i = 0;
    $(".btn").on("click", function () {
        selected_id_1 = $(this).attr("id");
        list_selected.push(block_number(selected_id_1));
        if (list_selected[i] !== y[i]) {
            $("h1").text("Game Over, Press Any Key to Restart");
            wrong_audio.play();
            restart_game();
        }
        else {
            i = i + 1;
            $(".btn").on("click", function () {
                selected_id_2 = $(this).attr("id");
                list_selected.push(block_number(selected_id_2));
                if (list_selected[i] !== y[i]) {
                    $("h1").text("Game Over, Press Any Key to Restart");
                    wrong_audio.play();
                    restart_game();
                }
                else {
                    $("h1").text("level 2")
                }

            });

        }
    });
}