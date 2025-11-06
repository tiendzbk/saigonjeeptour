var happiweb = {
    submitBooking: function () {
        $("#frm_booking").validate();
        if ($("#frm_booking").valid()) {
            var params = $("#frm_booking").serialize();
            $.ajax({
                type: "POST",
                data: params,
                url: URL + "/ajax/submitBooking.php",
                cache: false,
                beforeSend: function () {
                    $.LoadingOverlay("show");
                },
                success: function (data) {
                    $.LoadingOverlay("hide");
                    if (data == 3) {
                        errorAlert('Error', 'Validation errors occurred. Please confirm the fields and submit it again.');
                    } else if (data == 1) {
                        window.location = "success.html";
                    } else if (data == 0) {
                        errorAlert('Error', 'Failed to send your message. Please try later or contact the administrator by another method.');
                    }
                }
            });
        }
    }
}

