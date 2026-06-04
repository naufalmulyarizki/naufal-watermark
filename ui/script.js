function updateDatetime() {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, '0');
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var yy = String(now.getFullYear()).slice(-2);
    var hh = String(now.getHours()).padStart(2, '0');
    var min = String(now.getMinutes()).padStart(2, '0');
    var ss = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('datetime').textContent = dd + '/' + mm + '/' + yy + ' | ' + hh + ':' + min + ':' + ss;
}

$(function()
{
    window.onload = function(e){
        updateDatetime();
        setInterval(updateDatetime, 1000);

        window.addEventListener('message', function(event)
        {
            var item = event.data;
            if (item !== undefined && item.type === "logo")
            {
                if (item.display === true)
                {
                    $('#logo').delay(100).fadeIn( "fast" );
                } else if (item.display === false)
                {
                    $('#logo').fadeOut( "fast" );
                }
            }
        });
    };
});