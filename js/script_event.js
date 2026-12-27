//Event operation worked by Jquery Technology
$(document).ready(function (){
    //alert("You are ready for Jquery Operation");

    //When user select combo, change the card
    $("#eventSelect").on("change",function(){
        const selectValue=$(this).val();// get the value of option in combo box.
        //alert("You selected " + selectValue);

        //iterate card by card
        $(".shop-event-card").each(function(){
            if ($(this).data("event-name")===selectValue){
                //badge updating...
                $('.shop-event-card-badge').removeClass("selected");
                $(this).find('.shop-event-card-badge').addClass("selected");

                //circle icon updating...
                $('.shop-event-card').find('.shop-event-card-header i')
                   .attr('class', 'fa-regular fa-circle');
                $(this).find('.shop-event-card-header i')
                  .attr('class','fa-regular fa-circle-check text-primary');
            }
        });
    });

    //When user select card, chang the combo
    $(".shop-event-card").on("click", function(){
        const eventName=$(this).data("event-name");
        $('#eventSelect').val(eventName);

        //badge updating...
                $('.shop-event-card-badge').removeClass("selected");
                $(this).find('.shop-event-card-badge').addClass("selected");

                //circle icon updating...
                $('.shop-event-card').find('.shop-event-card-header i')
                   .attr('class', 'fa-regular fa-circle');
                $(this).find('.shop-event-card-header i')
                  .attr('class','fa-regular fa-circle-check text-primary');

    });


    function showError($groupEle){
        $groupEle.removeClass('success').addClass('error');
        $groupEle.find('.error-message').slideDown(150);
    }
    function showSuccess($groupEle){
        $groupEle.removeClass('error').addClass('success');
        $groupEle.find('.error-message').slideUp(150);
    }

    //When user enter the text into first name box
    $("#firstName").on("keyup blur",validateFirstName);
    function validateFirstName(){
        const fname=$("#firstName").val().trim();
        const $groupFele=$("#eventFirstName");
        if (fname.length<3){
            showError($groupFele);
            return false;
        }else{
            showSuccess($groupFele);
            return true;
        }
    }

    $("#lastName").on("keyup blur",validateLastName);
    function validateLastName(){
        const fname=$("#lastName").val().trim();
        const $groupLele=$("#eventLastName");
        if (fname.length<2){
            showError($groupLele);
            return false;
        }else{
            showSuccess($groupLele);
            return true;
        }
    }
    function isValidEmail(strEmail){
        const regex=/^[a-zA-Z0-9._]+@[a-zA-Z0-9._]+\.[a-zA-Z]{2,}$/;
        return regex.test(strEmail);
    }
     $("#emailAdd").on("keyup blur",validateEmail);
    function validateEmail(){
        const strEmail=$("#emailAdd").val().trim();
        const $groupEele=$("#eventEmailName");
        if (!isValidEmail(strEmail)){
            showError($groupEele);
            return false;
        }else{
            showSuccess($groupEele);
            return true;
        }
    }

    //when user click submit button, check name and email
    $("#registerForm").on("submit",function(e){
        e.preventDefault();

        //check each box
        const isFValid =validateFirstName();
        const isLValid =validateLastName();
        const isEValid =validateEmail();

        if(isFValid && isLValid && isEValid){
            //no error
            //get data from box
            const eventName=$("#eventSelect").val();
            const fname=$("#firstName").val().trim();
            const lname=$("#lastName").val().trim();
            const email=$("#emailAdd").val().trim();

            //prepare email
            //prepare email[organizermail,subject,body]
            const adminEmail="organizer@example.com";
            const subject=encodeURIComponent(`Event Registration:${eventName}`);
            const bodyMessage=encodeURIComponent(
                `Hello,\n\n`+
                `I would like to confirm my registration for the event.\n\n`+
                `Details:\n`+
                `-Full Name : ${fname} ${lname}\n`+
                `-Event Name : ${eventName}\n`+
                `-Email : ${email}\n\n`+
                `Thank you!`
            );
            //alert("send")
            //prepare email link="mailto:----?subject=---&body="
            const mailLink="mailto:"+adminEmail+
                            "?subject="+subject+
                            "&body="+bodyMessage;
            //send email--> window.location.href=mailLink
            window.location.href=mailLink;
        }
    });
});