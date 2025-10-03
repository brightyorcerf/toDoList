$(document).ready(function() {
    function addTask() {
        let taskText = $('#task-input').val().trim();
        if(taskText !== '') {
            let taskItem = $('<li></li>').text(taskText);
            let deleteBtn = $('<span class="delete-btn">×</span>');
            taskItem.append(deleteBtn).hide().fadeIn(500);
            $('#task-list').append(taskItem);
            $('#task-input').val('');
        }
    }

    $('#add-task').click(addTask);

    $('#task-input').keypress(function(e) {
        if(e.which == 13) {
            addTask();
        }
    });


    $('#task-list').on('click', 'li', function(e) {
        if(!$(e.target).hasClass('delete-btn')) {
            $(this).toggleClass('completed');
        }
    });


    $('#task-list').on('click', '.delete-btn', function() {
        $(this).parent().slideUp(300, function() {
            $(this).remove();
        });
    });


    $('#task-list').on('mouseenter', 'li', function() {
        $(this).css('background-color', '#e0f7fa');
    }).on('mouseleave', 'li', function() {
        $(this).css('background-color', '');
    });

    $('.filter-btn').click(function() {
        let filter = $(this).data('filter');
        if(filter === 'all') {
            $('#task-list li').fadeIn();
        } else if(filter === 'completed') {
            $('#task-list li').each(function() {
                $(this).toggle($(this).hasClass('completed'));
            });
        } else if(filter === 'pending') {
            $('#task-list li').each(function() {
                $(this).toggle(!$(this).hasClass('completed'));
            });
        }
    });
});
