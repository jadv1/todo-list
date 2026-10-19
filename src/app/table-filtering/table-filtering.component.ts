import { Component, ChangeDetectionStrategy } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {DatePipe, formatDate, registerLocaleData} from '@angular/common';
import localeEs from '@angular/common/locales/es';
// import { keys } from 'lodash-es';
// import isEmpty from 'lodash/isEmpty';
import $ from 'jquery';

registerLocaleData(localeEs, 'es');

export interface PeriodicElement {
  index:number[];
  fecha: string;
  menu: string[];
  sopas: string[];
  guarni: string[];
  ppcpl: string[];
  salad: string[];
}

function addDataInit(){

  var arrstrlunch: string[][]=[
    ['-','ARROZ', 'PATO', 'CALABAZA', '-'],
    ['-','ARROZ', 'BISTEC', 'CALABAZA', 'TOMATE',],
    ['-','ARROZ', 'HUEVOS y SARDINAS', 'TOMATE', '-'],
    ['JUDÍA', 'ARROZ', 'CARNE', '-','-'],
    ['JUDÍA', 'ARROZ', 'HUEVOS', 'CALABAZA', '-'],
    ['-','ARROZ', 'BISTEC', 'TOMATE', '-'],
    ['JUDÍA', 'ARROZ', 'PERRITO', 'CALABAZA', '-'],
    ['-','ARROZ', 'HAMBURGUESA', 'CALABAZA', 'TOMATE',],
    ['JUDÍA', 'ARROZ', 'CARNE EN SALSE', '-','-'],
    ['-','ARROZ', 'HUEVOS', 'BONIATO', '-'],
    ['-','ARROZ', 'PESCADO FRITO', 'BONIATO', '-'],
    ['-','ARROZ', 'PERRITO', 'BONIATO', 'ZANAHORIA',],
    ['FRIJOLES NEGRO', 'ARROZ', 'HAMBURGUESA', 'BONIATO', '-'],
    ['-','ESPAGUETI', 'CHORIZO, PICADILLO', 'ZANAHORIA', '-'],
    ['FRIJOLES COLORADOS', 'ARROZ', 'HÍGADO DE POLLO', 'BONIATO', '-'],
    ['-','ESPAGUETI', 'Jamón y queso', '-','-'],
    ['-','ARROZ AMAR. PESCADO', 'HÍGADO DE POLLO', 'BONIATO', ', ZANAHORIA',],
    ['FRIJOLES COLORADOS', 'ARROZ', 'TORTILLA', '-','-'],
    ['Chicharo', 'ARROZ', 'PERRITO', 'MALANGA', '-'],
    ['ESPAGUETI', 'ARROZ', 'POLLO', 'PIMIENTO', '-'],
    ['Chicharo', 'ARROZ', 'HUEVO', 'MALANGA', '-'],
    ['-','CONGRÍS', 'PERRITO', 'MALANGA', 'TOMATE',],
    ['Garbanzo', 'arroz', 'CARNE PUERCO', 'PLÁTANO HERVIDO', 'TOMATE',],
    ['FRIJOLES COLORADOS', 'ARROZ', 'BISTEC', 'BONIATO', '-'],
    ['GARBANZOS', 'ARROZ', 'TORTILLA', 'PLÁTANO FRITO', '-'],
    ['-','ARROZ', 'CARNE EN SALSA', 'TOMATE', '-'],
    ['POTAJE ???', 'ARROZ', 'CARNE DE RES', 'CALABAZA', '-'],
    ['GARBANZOS', 'ARROZ', 'BISTEC PUERCO', 'BONIATO', '-'],
    ['-','CONGRÍS', 'PERCADO EN SALSA', '-','-'],
    ['SOPA', '-','-','MALANGA', '-'],
    ['FRIJOLES NEGROS', 'ARROZ', 'REVOLTILLO CEBOLLA', 'BONIATO', 'TOMATE',],
    ['CHÍCHARO', 'ARROZ', 'POLLO', 'BONIATO', '-'],
    ['FRIJOLES COLORADOS', 'ARROZ', 'PESCADO FRITO', 'MALANGA', '-'],
    ['CHÍCHARO', 'ARROZ', 'CARNE RIPEADA', '-','-'],
    ['GARBANZO', 'ARROZ', 'CARNE PUERCO', 'BONIATO', '-'],
    ['GARBANZO', 'ARROZ', 'PERRITOS', 'BONIATO', '-'],
    ['-','CONGRIS', 'CARNE RIPEADA', 'BONIATO', 'TOMATE',],
    ['GARBANZO', 'ARROZ', 'PESCADO', 'TOMATE', '-'],
    ['GARBANZO', 'ARROZ', 'BISTEC PICADITO', 'MALANGA', 'TOMATE',],
    ['SOPA DE POLLO CON MALANGA', 'ARROZ', '-','BONIATO', 'TOMATE',],
    ['FRIJOLES BLANCOS', 'ARROZ', 'TORTILLA CEBOLLA', '-','TOMATE',],
    ['JUDÍAS', 'ARROZ', 'TORTILLA  QUESO', 'TOMATE', '-'],
    ['-','ARROZ', 'Perrito', 'HABICHUELA', 'BONIATO',],
    ['F. NEGROS', 'ARROZ', 'PESCADO', 'HABICHUELA', '-'],
    ['F. NEGROS', 'ARROZ', 'PESCADO', '-','-'],
    ['F. NEGROS', 'ARROZ', 'CARNES', 'TOMATE', '-'],
    ['CHÍCHAROS', 'ARROZ', 'ROPA VIEJA RES', 'TOMATE', '-'],
    ['-','ARROZ', 'REVOLTILLO CEBOLLA', 'MALANGA', 'HABICHUELAS',],
    ['-','ESPAGUETIS', 'HUEVO HERVIDO SALSA', '-','-'],
    ['-','ARROZ', 'PERRITO', 'TOMATE', 'BONIATO',],
    ['CHICHARO', 'ARROZ', 'TORTILLA', 'MALANGA', '-'],
    ['GARBANZOS', 'ARROZ', 'SARDINA', 'CALABAZA', '-'],
    ['F. NEGROS', 'ARROZ', 'REVOLTILLO', 'BONIATO', '-'],
    ['-','ESPAGUETIS', 'PERRITO', '-','-'],
    ['-','ARROZ', 'POLLO ROPA VIEJA', 'BONIATO', '-'],
    ['F. COLORADO', 'ARROZ', 'TORTILLA FRANCESA', '-','-'],
    ['JUDÍAS', 'ARROZ', 'ROPA VIEJA RES', 'TOMATE', '-'],
    ['-','-','-','-','-'],
    ['-','-','ESPAGUETI - PERRO - QUESO', '-','-'],
    ['F. NEGROS', 'ARROZ', 'BONITO', 'BONIATO', '-'],
    ['JUDÍAS', 'ARROZ', 'Pescado', 'PLATANO FRUTA', '-'],
    ['F. NEGROS', 'ARROZ', 'revoltillo cebolla', 'platano fruta', '-'],
    ['-','-','ARROZ POLLO', 'Habichuela', 'PLATANO FRUTA',],
    ['f. negros', 'arroz', 'sardina', '-','-'],
    ['chícharros', 'arroz', 'revoltillo cebolla', 'Malanga hervida', '-'],
    ['chicharros', 'arroz', 'Aporreado d pollo', 'Málaga hervida', '-'],
    ['-','arroz', 'garbanzos fritos con carne de puerco', 'plátano fruta', '-'],
    ['-','espaguetis 1 huevo hervido', '-','-','-'],
    ['f. negros', 'arroz', 'huevos', 'plátano fruta', '-'],
    ['-','arroz', 'ropa vieja de puerco ', 'plátano hervido ', '-'],
    ['sopa pescado', 'arroz', '-','-','-'],
    ['-','-','Arroz amarillo de cerdo', 'plátano madur. frito', 'aguacate',],
    ['-','arroz', 'cerdo', '-','-'],
    ['-','arroz', 'picadillo res con papa', 'aguacate', '-'],
    ['-','Puré de viandas', 'pollo', '-','-'],
    ['f. negro', 'arroz', 'picadillo res', 'plátano', '-'],
    ['chícharos', 'arroz', 'carne de res y queso', 'aguacate', '-'],
    ['-','arroz y tamales', 'picadillo de res', '-','-'],
    ['-','espaguetis con queso', '-','-','-'],
    ['-','congrís', 'picadillo de res', 'boniato', '-'],
    ['sopa carne res', 'Arroz', 'picadillo de pechuga pollo', 'aguacate', '-'],
    ['f. colorados', 'arroz', 'picadillo cerdo', 'boniato', '-'],
    ['-','-','-','-','-'],
    ['-','espagueti con picadillo pollo', '-','Málaga hervida', '-'],
    ['F. NEGRO', 'ARROZ', 'CARNE RES', 'Abichuelas', '-'],
    ['-','Arroz', 'Pescado', 'Aguacate', 'Malanga Puré',],
    ['F. colorado', 'Arroz', 'Pollo picadillo pechuga', 'Aguacate', '-'],
    ['Chícharo', 'Arroz', 'Pescado', 'Malanga', '-'],
    ['F. negros', 'Arroz', 'Res Ropa vieja', 'Plátano hervido', 'Aguacate',],
    ['F. negros', 'Arroz', 'Res Ropa vieja', 'Papas chicharrita', 'Habichuela',],
    ['F. colorado', 'Arroz', 'Cerdo Picadillo', 'Plátano maduro', '-'],
    ['Judía', 'Arroz', 'Res Picadillo', 'Aguacate', '-'],
    ['F. negros', 'Arroz', 'Res Picadillo', 'Pepino', '-'],
    ['-','-','Espaguetis - salchicha - queso', '-','-'],
    ['Garbanzos', 'Arroz', 'Pollo picadillo', 'Boniato hervido', 'Pepino',],
    ['F. negros', 'Arroz', 'Tortilla cebolla', 'Pepino', 'Plátano maduro',],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['-','Congrís', 'Cerdo', 'Boniato hervido', '-'],
    ['F. colorado', 'Arroz', 'Cerdo', 'Aguacate', '-'],
    ['Judía', 'Arroz', 'Res Ropa vieja', 'Plátano maduro', '-'],
    ['F. colorado', 'Arroz', 'Perro', 'Boniato hervido', 'Tomate',],
    ['-','Papa hervida', 'Pescado Bonito', '-','-'],
    ['garbanzos', 'arroz', 'sardinas', 'tomate', '-'],
    ['f. blancos', 'Arroz', 'picadillo res', 'tomate', '-'],
    ['f. negros', 'arroz', 'picadillo pollo', 'aguacate', '-'],
    ['garbanzos', 'arroz', 'Tortilla', 'boniato', '-'],
    ['-','-','Coditos con salchichas y queso', '-','-'],
    ['chicharos', 'arroz y papas fritas', 'picadillo pollo', '-','-'],
    ['garbanzos', 'arroz', 'perrito', '-','-'],
    ['chicharos', 'arroz', 'bonito', '-','-'],
    ['-','-','Espaguetti queso perrito', '-','-'],
    ['f. negros', 'arroz', 'picadillo pollo', 'Boniato', '-'],
    ['F. negros', 'Arroz', 'Cerdo Picadillo', 'Aguacate', '-'],
    ['F. colorado', 'Arroz', 'Res Ropa vieja', 'Plátano frito', 'Pepino',],
    ['F. negros', 'Arroz', 'Cerdo Picadillo', 'Pepino', '-'],
    ['F. colorado', 'Arroz', 'Pescado Aporreado', 'Plátano frito', 'Pepino',],
    ['Chícharo', 'Arroz', 'Perrito en salsa', 'Pepino', '-'],
    ['F. negros', 'Arroz', 'Cerdo Picadillo', 'Pepino', '-'],
    ['Garbanzos', 'Arroz', 'Huevo con salchicha', 'Boniato hervido', 'Aguacate',],
    ['Chícharo', 'Arroz', 'Tortilla', 'Pepino', '-'],
    ['Garbanzos', 'Arroz', 'Res Picadillo', 'Pepino', '-'],
    ['-','-','Espaguetis - salchicha - queso', '-','-'],
    ['Garbanzos', 'Arroz', 'Res Picadillo', 'Plátano maduro', '-'],
    ['-','Espaguetis', 'Huevo hervido', '-','-'],
    ['F. colorado', 'Arroz', 'Cerdo', 'Plátano frito', 'Pepino',],
    ['F. negros', 'Arroz', 'Pescado Bonito', 'Pepino', 'Plátano frito',],
    ['F. colorado', 'Arroz', 'Revoltillo', 'Aguacate', '-'],
    ['Judía', 'Arroz', 'Cerdo', 'Pepino', '-'],
    ['Judía', 'Arroz', 'Revoltillo', 'Aguacate', '-'],
    ['F. negros', 'Arroz', 'Pollo', 'Habichuela', 'Plátano maduro',],
    ['F. negros', 'Arroz', 'Pollo', 'Habichuela', 'Plátano maduro',],
    ['Chícharo', 'Arroz', 'Revoltillo', 'Habichuela', '-'],
    ['F. negros', 'Arroz', 'Res Picadillo', 'Habichuela', '-'],
    ['-','Arroz', 'Res', 'Habichuela', 'Plátano maduro',],
    ['-','-','-','-','-'],
    ['-','Arroz', 'Pollo en salsa', 'Plátano frito', 'Aguacate',],
    ['Garbanzos', 'Arroz', 'Cerdo', 'Plátano maduro', 'Aguacate',],
    ['-','Congrís', 'Tortilla cebolla', 'Plátano frito', 'Aguacate',],
    ['-','Congrís', 'Pollo', 'Plátano tostones', 'Aguacate',],
    ['-','-','Espaguetis - queso', '-','-'],
    ['-','Arroz', 'Res Picadillo', 'Malanga', 'Aguacate',],
    ['F. colorado', 'Arroz', 'Pollo en salsa', 'Aguacate', 'Boniato hervido',],
    ['Sopa pollo', 'Arroz', 'Pollo', 'Plátano fufú', 'Aguacate',],
    ['-','Arroz', 'Hígado Pollo', 'Boniato hervido', 'Aguacate',],
    ['Judía', 'Arroz', 'Pollo picadillo pechuga', 'Aguacate', '-'],
    ['Lentejas', 'Arroz', 'Hígado Pollo', 'Boniato hervido', '-'],
    ['-','Congrís', 'Res', 'Pepino', 'Plátano frito',],
    ['-','Arroz', 'Res Picadillo', 'Yuca hervida', 'Pepino',],
    ['-','Arroz', 'Pollo en salsa', 'Aguacate', 'Boniato hervido',],
    ['-','Arroz', 'Hígado Pollo', 'Yuca hervida', 'Aguacate',],
    ['-','Arroz', 'Hígado Pollo', 'Boniato hervido', 'Aguacate',],
    ['Garbanzos', 'Arroz', 'Pollo en salsa', '-','-'],
    ['-','-','Arroz con Pollo', 'Aguacate', 'Boniato hervido',],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
        

  ]

  var arrstrdiner: string[][]= [
    ['-','ARROZ', 'PESCADO', 'CALABAZA', '-'],
    ['-','ARROZ', 'POLLO', 'CALABAZA', ', TOMATE',],
    ['JUDÍA', 'ARROZ', 'SARDINAS', '-','-'],
    ['JUDÍA', 'ARROZ', 'POLLO', '-','-'],
    ['-','ARROZ', 'PERRITO EN SALSA', '-','-'],
    ['-','ARROZ', 'POLLO', 'CALABAZA', ', TOMATE',],
    ['-','ARROZ', 'SARDINAS', 'CALABAZA', ', TOMATE',],
    ['-','ARROZ', 'POLLO', 'PIMIENTOS', '-'],
    ['-','ARROZ', 'SARDINAS', 'TOMATE', '-'],
    ['FRIJOLES NEGROS', 'ARROZ', 'PATO RIPIAO', 'BONIATO', '-'],
    ['-','ARROZ', 'PESCADO EN SALSA', 'BONIATO', '-'],
    ['-','ARROZ', 'POLLO EN SALSA', 'FUFÚ DE PLÁTANO', '-'],
    ['-','ARROZ', 'SARDINAS', 'PLÁTANO FRITO', '-'],
    ['-','ARROZ', 'POLLO PECHUGA', 'ZANAHORIA', '-'],
    ['-','ARROZ', 'PESCADO', 'PIMIENTOS', 'BONIATO',],
    ['-','ARROZ', 'SARDINAS', 'BONIATO', ', ZANAHORIA',],
    ['-','CONGRÍS', 'POLLO PECHUGA', 'BONIATO', ', ZANAHORIA',],
    ['-','CONGRÍS', 'CARNE DE PUERCO', 'BONIATO', ', ZANAHORIA',],
    ['-','ARROZ', 'POLLO', 'PIMIENTOS', '-'],
    ['-','ARROZ', 'ATÚN', 'PLÁTANO FRITO', ', PIMIENTO',],
    ['FRIJOLES ???', 'ARROZ', 'CARNE DE PUERCO TROCEADA', 'TOMATE', 'MALANGA',],
    ['SOPA', 'ARROZ', 'CARNE PUERCO RIPEADA', 'MALANGA', '-'],
    ['-','ARROZ', 'SARDINAS ORTIZ', 'PLÁTANO FRITO', '-'],
    ['-','POLLO ARROZ', '-','PLÁTANO FRITO', 'TOMATE',],
    ['-','ARROZ', 'SARDINA ORTIZ', 'BONIATO', 'TOMATE',],
    ['-','ARROZ', 'POLLO', 'BONIATO', '-'],
    ['-','CONGRÍS', 'PESCADO EN SALSA', 'CALABAZA', 'TOMATE',],
    ['-','ARROZ', 'BISTEC PUERCO', 'CALABAZA', 'PIMIENTO',],
    ['FRIJOLES COLORADO', 'ARROZ', 'CARNE DE RES', '-','-'],
    ['SOPA POLLO', '-','-','MALANGA', '-'],
    ['-','-','-','-','-'],
    ['-','ARROZ', 'POLLO', 'ZANAHORIA', 'BONIATO',],
    ['-','ARROZ', 'PESCADO', 'MALANGA', 'ZANAHORIA',],
    ['CHÍCHARO', 'ARROZ', 'SARDINAS', 'BONIATO', '-'],
    ['-','ARROZ', 'CARNE PUERCO', 'BONIATO', '-'],
    ['-','POLLO ARROZ', '-','PLÁTANO FRITO', 'ZANAHORIA',],
    ['GARBANZO', 'ARROZ', 'PECHUGA POLLO', 'ZANAHORIA', '-'],
    ['FRIJOLES NEGROS', 'ARROZ', 'PESCADO', 'TOMATE', '-'],
    ['-','ARROZ AMARILLO CON PERRITO', '-','ZANAHORIA', 'BONIATO',],
    ['FRI. NEGROS', 'ARROZ', 'POLLO ROPA VIEJA', 'PLÁTANO FRITO', '-'],
    ['SOPA', 'ARROZ', 'SARDINA', 'PLÁTANO EN FRUTA', '-'],
    ['-','ARROZ', 'BISTEC CERDO', 'TOMATE', '-'],
    ['-','ARROZ', 'POLLO PECHUGA', 'BONIATO', '-'],
    ['-','ARROZ', 'CERDO FAJITA SALSA', 'MALANGA', 'PLATANO FRUTA',],
    ['-','-','-','-','-'],
    ['-','PURÉ DE MALANGA, ARROZ', 'POLLO', 'Habichuela', '-'],
    ['-','ARROZ', 'SARDINA', 'PLATANO FRUTA', '-'],
    ['-','ARROZ PERRITO', '-','Habichuela', 'boniato, tomate',],
    ['FRIJOLES', 'ARROZ', 'BISTEC', 'PLATANO FRITO', 'TOMATE',],
    ['-','ARROZ', 'PESCADO', 'MALANGA', 'TOMATE',],
    ['-','ARROZ POLLO', '-','BONIATO', 'TOMATE',],
    ['SOPA DE CARNE BONIATO', 'ARROZ', '-','-','-'],
    ['-','ARROZ', 'POLLO', 'PLATANO FRITO', 'MALANGA',],
    ['F. COLORADOS', 'ARROZ', 'ROPA VIEJA DE PUERCO', 'MALANGA', '-'],
    ['-','ARROZ', 'SARDINA', 'MALANGA', '-'],
    ['SOPA DE POLLO', 'ARROZ', 'SARDINA CON CEBOLLA', '-','-'],
    ['-','ARROZ', 'BISTEC POLLO', 'BONIATO', '-'],
    ['-','-','-','-','-'],
    ['-','ARROZ', 'CARNE PUERCO', 'MALANGA', '-'],
    ['-','-','-','-','-'],
    ['frijoles negros', 'ARROZ', 'POLLO PICADO', 'Platano FRITO', '-'],
    ['-','arroz', 'pescado', 'calabaza', '-'],
    ['-','ARROZ AMARILLO', 'PERRO EN SALSA', 'BONIATO', '-'],
    ['f. negros', 'arroz', 'sardina', '-','-'],
    ['-','-','espagueti pollo', 'Platano fruta', '-'],
    ['-','arroz', 'perrito en salsa', 'plátano maduro frito', '-'],
    ['-','arroz', 'sardina salteadas con cebolla', 'plátano hervido', '-'],
    ['f. negros', 'arroz', 'pollo pechuga', 'plátano fruta', '-'],
    ['-','arroz', 'aporreado de pescado', 'plátano hervido', '-'],
    ['-','arroz', 'perro en salsa', 'plátano fruta', '-'],
    ['-','arroz', 'pollo pechuga', 'calabaza', '-'],
    ['-','-','codito a la boloñeza de perro con queso', 'Malanga', '-'],
    ['F. Colorado', 'arroz', 'Pollo (ropa vieja)', 'Malanga', '-'],
    ['-','arroz', 'pescado', 'boniato', '-'],
    ['-','arroz', 'fajita de pollo', 'boniato', 'aguacate',],
    ['-','arroz', 'sardina', 'puré boniato', '-'],
    ['-','arroz', 'pechuga pollo', 'plátano frito', 'aguacate',],
    ['garbanzos', 'arroz', 'sardinas', 'aguacate', '-'],
    ['f. negro', 'arroz', 'picadillo de pechuga pollo', 'plátano hervido', '-'],
    ['-','arroz', 'pescado aporreado', 'boniato', '-'],
    ['-','arroz', 'ropa vieja res', 'plátano hervido', '-'],
    ['-','congrís', 'picadillo de pechuga pollo', 'plátano frito', 'aguacate',],    
    ['-','-','-','-','-'],
    ['garbanzo', 'arroz', 'aporreado d cerdo', 'ensalada d habichuela', '-'],
    ['f. negro', 'arroz', 'pollo', '-','-'],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['Sopa pollo - malanga', '-','-','Boniato hervido', '-'],
    ['-','Arroz', 'Pollo picadillo', 'Plátano maduro', '-'],
    ['-','Arroz', 'Pollo picadillo', 'Plátano maduro', '-'],
    ['-','Arroz', 'Pollo picadillo pechuga', 'Plátano maduro', '-'],
    ['Garbanzos', 'Arroz', 'Res', 'Boniato hervido', '-'],
    ['-','-','-','-','-'],
    ['-','Congrís', 'Res Ropa vieja', 'Plátano maduro', '-'],
    ['-','-','Pescado Bonito', 'Malanga', '-'],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['-','Arroz', 'Pescado Bonito', 'Boniato hervido', '-'],
    ['-','Arroz', 'Pollo picadillo', 'Aguacate', '-'],
    ['Garbanzos', 'Arroz', 'Pollo picadillo', 'Yuca hervida', 'Tomate',],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],
    ['-','Arroz', 'picadillo cerdo', 'aguacate', '-'],
    ['-','Arroz', 'picadillo res', 'tomate', '-'],
    ['-','arroz', 'picadillo pollo', 'tomate', '-'],
    ['garbanzos', 'Arroz', 'sadinas', 'tomate', '-'],
    ['-','Arroz', 'picadillo res', 'Aguacate', '-'],
    ['-','Arroz', 'Pescado', 'Aguacate', '-'],
    ['-','Arroz', 'picadillo res', 'Aguacate', '-'],
    ['-','Arroz', 'picadillo puerco', 'Boniato', 'tomate',],
    ['-','Arroz', 'picadillo res', 'tomate', '-'],
    ['-','Arroz', 'Res Picadillo', 'Aguacate', '-'],
    ['-','Arroz', 'Pescado Sardina', 'Plátano hervido', 'Aguacate',],
    ['-','Arroz', 'Res Picadillo', 'Aguacate', '-'],
    ['-','Arroz', 'Res Picadillo', 'Plátano frito', 'Aguacate',],
    ['-','Arroz', 'Pescado Bonito', 'Plátano frito', '-'],
    ['-','Arroz', 'Pollo picadillo', 'Papa hervida', 'Aguacate',],
    ['-','Arroz', 'Pollo picadillo', 'Boniato hervido', 'Aguacate',],
    ['-','Arroz', 'Pollo picadillo', 'Aguacate', '-'],
    ['-','Arroz', 'Pescado', 'Plátano maduro', '-'],
    ['-','Arroz', 'Pescado', 'Plátano frito', 'Aguacate',],
    ['-','Arroz', 'Pollo', 'Aguacate', 'Plátano maduro',],
    ['-','Arroz', 'Pollo picadillo pechuga', 'Pepino', 'Plátano frito',],
    ['-','Arroz', 'Pescado', 'Plátano frito', 'Aguacate',],
    ['-','Arroz', 'Res', 'Aguacate', 'Plátano hervido',],
    ['-','Arroz', 'Res', 'Pepino', 'Plátano maduro',],
    ['-','Arroz', 'Res', 'Aguacate', 'Plátano maduro',],
    ['-','Arroz', 'Cerdo', 'Habichuela', 'Plátano frito',],
    ['-','-','-','-','-'],
    ['-','Arroz', 'Pescado Bonito', 'Aguacate', 'Plátano maduro',],
    ['-','Arroz', 'Res Picadillo', 'Aguacate', 'Plátano frito',],
    ['-','Arroz', 'Pescado Bonito', 'Habichuela', '-'],
    ['-','Arroz', 'Pollo', 'Habichuela', 'Plátano maduro',],
    ['-','Congrís', 'Pollo', 'Plátano maduro', 'Aguacate',],
    ['-','Arroz', 'Pescado Sardina', 'Aguacate', 'Plátano frito',],
    ['-','Arroz', 'Pescado Sardina', 'Aguacate', 'Plátano maduro',],
    ['-','Congrís', 'Pescado Sardina', 'Plátano maduro', '-'],
    ['-','Congrís', 'Pescado Sardina', 'Plátano tostones', 'Aguacate',],
    ['Lentejas', 'Arroz', 'Pollo ripiado', 'Aguacate', '-'],
    ['-','-','-','-','-'],
    ['F. colorado', 'Arroz', 'Pescado Sardina', 'Boniato hervido', 'Aguacate',],
    ['Sopa pollo', 'Arroz', 'Pollo', 'Aguacate', '-'],
    ['-','Arroz', 'Pescado Bonito', 'Boniato hervido', 'Aguacate',],
    ['Judía', 'Arroz', 'Pescado Bonito', 'Aguacate', '-'],
    ['Lentejas', 'Arroz', 'Pescado Sardina', 'Boniato hervido', '-'],
    ['-','Congrís', 'Pescado Sardina', 'Plátano frito', '-'],
    ['-','Arroz', 'Pollo picadillo', 'Boniato hervido', '-'],
    ['-','-','Arroz con Pollo', 'Boniato hervido', 'Aguacate',],
    ['-','Arroz', 'Pescado Bonito', 'Yuca hervida', 'Aguacate',],
    ['-','Arroz', 'Pescado Bonito', 'Boniato hervido', 'Aguacate',],
    ['-','Arroz', 'Pescado Sardina', '-','-'],
    ['-','Arroz', 'Pescado Sardina', 'Aguacate', 'Boniato hervido',],
    ['-','-','-','-','-'],
    ['-','-','-','-','-'],  
  ]

  var lunch: {sp: string, guar: string, pp: string, ens: string} [] = new Array();
  var diner: {sp: string, guar: string, pp: string, ens: string} [] = new Array();

  for (let i = 0; i < arrstrlunch.length; i++) {
   lunch.push({sp: arrstrlunch[arrstrlunch.length-i-1][0].toUpperCase(), guar:arrstrlunch[arrstrlunch.length-i-1][1].toUpperCase(), pp:arrstrlunch[arrstrlunch.length-i-1][2].toUpperCase(), ens: arrstrlunch[arrstrlunch.length-i-1][3].toUpperCase()});
   diner.push({sp: arrstrdiner[arrstrlunch.length-i-1][0].toUpperCase(), guar:arrstrdiner[arrstrlunch.length-i-1][1].toUpperCase(), pp:arrstrdiner[arrstrlunch.length-i-1][2].toUpperCase(), ens: arrstrdiner[arrstrlunch.length-i-1][3].toUpperCase()});
  }
  
  var ELEMENT_DATA: PeriodicElement[]=new Array();
  let datecol = new Date('2024.04.22');
  for (let i = 0; i < lunch.length; i++) {    
        
    ELEMENT_DATA[lunch.length-i-1]={
      index: [lunch.length-i-1],
      fecha: formatDate( datecol.setDate(datecol.getDate()+1), 'dd-MMM', 'es'), 
      menu: [
        'almuerzo',
        'comida'], 
      sopas: [
        lunch[lunch.length-i-1].sp,
        diner[lunch.length-i-1].sp],         
      guarni: [
        lunch[lunch.length-i-1].guar,
        diner[lunch.length-i-1].guar],  
      ppcpl: [
        lunch[lunch.length-i-1].pp,
        diner[lunch.length-i-1].pp],  
      salad: [
        lunch[lunch.length-i-1].ens,
        diner[lunch.length-i-1].ens]
    }
    
  }  
  return ELEMENT_DATA;
}

@Component({
    selector: 'app-table-filtering',
    templateUrl: './table-filtering.component.html',
    styleUrl: './table-filtering.component.css',
    providers: [DatePipe],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TableFilteringComponent {
[x: string]: any;
  displayedColumns: string[] = ['fecha', 'menu', 'sopas', 'guarnicn', 'ppcpl',  'salad'];

  dataSource = new MatTableDataSource(addDataInit());    
  
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  settingEventjadv(){
    // var ae = $('<a/>', {text: 'Hi!', href: '/filter'});
    // $('#buttonmenu').append(ae);
    // $("#amax").on("click", function() {
    //   // $("#amax").hide();      
      $("#prin").show(); 
      $("mat-icon").show(); 
    // });
    // $("#amax").attr("href", "/filter");
    // $("#prin").attr("display");
    // $("#amax").trigger("click");
    // $("#prin").removeAttr("display");
    $("#amax").hide(); 
    // $("#amax").click(function( event ) {
    //   event.preventDefault();
    //   $( this ).hide();
    // });    
  }
  ngOnInit(): void {   
    // <a id="prin" style="display: none;" [routerLink]="['/']">PANLLA PRINCIPAL</a>
    var ae = $('<a/>', {
      id: "prin", 
      text: 'IR A INICIO', 
      href: '/'}).css('margin-left', '1em').css('margin-right', '2em');
      
      // var ic = $('<mat-icon/>');
      // ic.attr('aria-hidden', "false");      
      // ic.attr('aria-label', "Example home icon");
      // ic.attr('fontIcon', "home");

      // ae.append(ic);
  // var diva = $('<div/>').append(ae)
    // $('#buttonmenu').append(ae);
    $('#buttonmenu').append(ae);
    $("#amax").hide(); 
    // $("#prin").show(); 
  }
  
}

