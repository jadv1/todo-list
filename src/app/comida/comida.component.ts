import { Component, ChangeDetectionStrategy } from '@angular/core';

declare function greet(): void;

@Component({
    selector: 'app-comida',
    templateUrl: './comida.component.html',
    styleUrl: './comida.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ComidaComponent{
  constructor(){}

  reglasCocina = [    
    "Horario de almuerzo: 13:00PM.",    

    "No utilizar los alimentos de Radamés (Arroz, frijoles, Aceite) para dárselos a Gladys, pues los mismos son para la alimentación de Radamés.",

    "No utilizar los alimentos de Gladys (Arroz, frijoles, Aceite) para que el resto de la familia coma, pues los mismos son para la alimentación de Gladys.",

    "El aceite usado guardarlo en un recipiente (p.e. pozuelito) y ponerlo en la mesita detrás de la puerta al costado del closet.",

    "Cuando compre un cartón de huevos, 15 serán guardados en la caja fría y el resto se dejará afuera en la gavetica del refrigerador.",

    "La sopa: separar un poco de caldo y guardar el resto. No echar fideos a todo el caldo, pues los mismos se ponen blandos y agrios al pasar los días.",

    "La Olla: Después de usarla, fregar bien con agua caliente y guardarla en la mesita detrás la puerta.",

    "Utilizar los pomos de 5L vacíos que van quedando para guardar agua de la calle para que sea utilizada al cocinar.",

    "Contar el fondo a la salida del turno.",

    "Nada que pertenezca a mi mamá o a mí debe salir de la casa sin mi expreso consentimiento, ya sea alimento, ropa, comida o cualquier otra cosa.",

    "MUCHA ATENCIÓN con los productos que tengan fecha de caducidad, si se compra alguno, entonces los más antiguos deberán usarse primero.",

    "Hay que evitar que Gladys se acostumbre a no tener que masticar, por tanto no abusar del uso del picadillo con las carnes y los pescados como por ejemplo el pollo, pargo, etc. Una solución podría ser, ropa vieja o cortes en pequeños pedazos.",

    "Evita congelar, la comida debe ser hecha en el día, en la mayoría de lo posible.",

    "Cocinar lo más natural posible, sin pastillas saborizantes, por ejemplo. ",

    "Barbara mi prima irá de vez en cuando para verificar cómo va todo, incluyendo el/la almuerzo/comida, ese día ella deberá almorzar/comer lo que se le haga a Gladys.",

  ];

  licontent1 = "El horario de almuerzo para Gladys deberá de respetarse dado que todo lo que sea fuera de su rutina diaria agraba considerablemente su enfermedad.";
  
}
