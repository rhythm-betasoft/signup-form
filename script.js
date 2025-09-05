// $("#abc").click(function(){
//     $("#ab").toggle();
// })

$(document).ready(function(){

    $("#form-1").submit(function(event){
        event.preventDefault();
        const fname = $("#fName").val();
        const lname=$("#lName").val();
        const email = $("#exampleInputEmail1").val();
        const password=$("#password").val();
        const confirmpass=$("#cpassword").val();
        const selectedGender = $('input[name="gender1"]:checked').val();
      
        let isValid = true;

        

        if (fname === "") {
            $("#missing-fName").text("Please fill in your first name.").css("color", "red");
            isValid = false;
        }
        if (lname === "") {
            $("#missing-lName").text("Please fill in your last name.").css("color", "red");
            isValid = false;
        }
        if (email === "") {
            $("#missing-email").text("Please fill in your email.").css("color", "red");
            isValid = false;
        }
        if(!password.length>=8){
            $("#small-password").text("password must be atleast of 8 words").css("color", "red");
            isValid=false;
        }
        if(password!=confirmpass){
            $("#incorrect-cpassword").text("Confirm Password should be same as Password").css("color","red");
            isValid=false;
        }
        if (!selectedGender) {
            // alert("Please select a gender.");
            $("#gend").text("Please Select a Gender").css("color","red");
            isValid = false;
        }
       
        if (!$("#exampleCheck1").prop("checked")) {
            // alert("You must accept all terms to proceed.");
            // return; 
            $("#tick").text("You must Accept all the terms").css("color","red");
            isValid=false;
        }
        if (isValid) {
            $("#form-2 #fname2").val(fname);
            $("#form-2 #lname2").val(lname);
            $("#form-2 #exampleInputEmail2").val(email);
            $("#form-2 #password2").val(password);
            $("#form-2 #gender2").val(selectedGender);
            $("#form-2 #cpassword2").val(confirmpass);
             $(`#form-2 input[name="gender2"][value="${selectedGender}"]`).prop('checked', true);
             $("#ab").show();
        }

        $("#delete-btn-2").on('click', function(event){
            event.preventDefault();
            $("#form-2")[0].reset();
            console.log("Form 2 data deleted.");
        });
        // $("#ab").show();
    })


})