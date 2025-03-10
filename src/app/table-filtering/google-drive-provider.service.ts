import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// @Injectable({
//   providedIn: 'root'
// })
// export class GoogleDriveProviderService {

//   constructor() { }
// }

@Injectable()
export class GoogleDriveProvider {
  data: any = null;

  constructor(public http: HttpClient ) { }

  public getSheetData(): Observable<any> {
    //https://docs.google.com/spreadsheets/d/1WRXG07WTKAscROr6CVYuqUXYGrj8epe0lVgZLdJ_1bc/pubhtml?gid=478619829&single=true
    const sheetId = '1WRXG07WTKAscROr6CVYuqUXYGrj8epe0lVgZLdJ_1bc';
    const url = `https://spreadsheets.google.com/feeds/list/${sheetId}/od6/public/values?alt=json`;

    return this.http.get(url)
      .pipe(
        map((res: any) => {
          const data = res.feed.entry;

          const returnArray: Array<any> = [];
          if (data && data.length > 0) {
            data.forEach((entry: { [x: string]: { [x: string]: any; }; }) => {
              const obj = {};
              for (const x in entry) {
                // if (x.includes('gsx$') && entry[x].$t) {
                //   obj[x.split('$')[1]] = entry[x]['$t'];
                // }
              }
              returnArray.push(obj);
            });
          }
          return returnArray;
        })
      );
  }
}
//https://stackoverflow.com/questions/59036475/google-sheets-api-in-angular

// AngularJS injection example
// https://v17.angular.io/guide/creating-injectable-service