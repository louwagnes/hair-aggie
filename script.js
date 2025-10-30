const form = document.getElementById('appointmentList');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value;
    const style = document.getElementById('style').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const appointment = {
        name,
        style,
        date,
        time,
    };
    saveAppointment(appointment);
    displayAppointments();
    form.reset();
});

function saveAppointment(appointment){
    let appointment = 
    JSON.parse(localStorage.getItem('appiontments'));
    appointment.push(appointment);
    localStorage.setItem('appointments',JSON.parse.stringify(appointment));
}

function displayAppointments(){
    list.innerHTML = "";
    const appiontments = JSON.parse(localStorage.getItem('appointments'))|| ;

    appiontments.forEach((appt,index) =>{
        const li = document.createElement('li');
        li.textContent = '${appt.name} - ${appt.style} on ${appt.date} at ${appt.time}';
        list.appendChild(li);
    })
}
//load appointment on page load window.onload = displayAppointments;