function llamada()
{
    let minutos = parseInt(document.getElementById("minutos").value);
    let dia = document.getElementById("dia").value;
    let turno = document.getElementById("turno").value;

    let costo = 0;
    let impuesto = 0;
    let total = 0;
    let mensaje = "";

    if (minutos <= 0)
    {
        mensaje = "Ingrese una cantidad válida de minutos";
    }
    else
    {
    
        if (minutos <= 5)
        {
            costo = minutos * 100;
        }
        else if (minutos <= 8)
        {
            costo = (5 * 100) + (minutos - 5) * 80;
        }
        else if (minutos <= 10)
        {
            costo = (5 * 100) + (3 * 80) + (minutos - 8) * 70;
        }
        else
        {
            costo = (5 * 100) + (3 * 80) + (2 * 70) + (minutos - 10) * 50;
        }

        
        if (dia == "domingo")
        {
            impuesto = costo * 0.03;
        }
        else
        {
            if (turno == "mañana")
            {
                impuesto = costo * 0.15;
            }
            else if (turno == "tarde")
            {
                impuesto = costo * 0.10;
            }
        }

        total = costo + impuesto;

        mensaje = "Costo de la llamada: " + costo +
                  "<br>Impuesto: " + impuesto +
                  "<br>Total a pagar: " + total;
    }

    document.getElementById("resultado").innerHTML = mensaje;
}