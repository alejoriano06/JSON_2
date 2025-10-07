boton = document.getElementById("boton")

boton.addEventListener('click', ()=>{

    fetch("menu.json")

    .then(response => response.json())    

    .then(data =>{
    // console.log("llegaron los datos con exito");

    data.forEach(plato =>{

        console.log("platillo: " + plato.platillo + "tipo: " + plato.tipo + "precio:" + plato.precio);
        
    })
})

.catch(error => {
    console.log("mi rey hay un error")
})


})