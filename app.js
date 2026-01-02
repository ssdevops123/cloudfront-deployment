/**
 * Created by john on 3/16/17.
 */

import { environment } from '../environments/environment';
export class AppConfig {
    // tslint:disable-next-line: variable-name
    public readonly ui_version = '4.14.0';
    // tslint:disable-next-line: variable-name
    public readonly backend_version = '1.10.27';


    public readonly remoteDevUrl = 'https://api-dev.plethy.net:443/v2.0'; // node vpn
    public readonly qaUrl = 'https://api-qa.plethy.net:443/v2.0'; // node qa
    public readonly remoteProdUrl = 'https://api.plethy.net:443/v2.0'; // node prod
    public readonly localApiUrl = 'http://localhost:443/v2.0';
    public readonly remoteUatUrl = 'https://api-uat.plethy.net:443/v2.0'; // node uat
    public readonly remoteDemoUrl = 'https://api-demo.plethy.net:443/v2.0'; // node demo
    public readonly stageUrl = 'https://api-stage.plethy.net/v2.0'; // node stage
    public readonly dev2Url = 'https://api-dev2.plethy.net:443/v2.0'; // node dev2
    public apiUrl = '';
    public readonly videoUrl = '';
    public readonly videoTnUrl = '';
    public readonly sensorOptionTypeId: string = '590793e16699e53b763afccd';
    public readonly healthOptionTypeId: string = '59079c806699e53b763afccf';
    public readonly genderOptionTypeId: string = '59079c686699e53b763afcce';
    public readonly hcfOptionTypeId: string = '59270f11188d2823198f7185';
    public readonly hcpOptionTypeId: string = '59270f79188d2823198f7188';
    public readonly titleOptionTypeId: string = '59270fda188d2823198f718a';
    public readonly specialtyOptionTypeId: string = '5927102b188d2823198f718e';
    public readonly ethnicityOptionTypeId: string = '5928bce38e1dd147ac692986';
    public readonly scoringtableId: string = environment.production ? '4j7ozhgpz8jm8uu6r3svgbyo' : '4aqor40eg1une3cjn1lrbrra';
    public readonly checkListOptionTypeId: string = '5991c6f6fe87c5422241222a';
    public readonly patientStatusTypeId: string = '59bc1ca19dace14c430dead7';
    public readonly eocTimePeriodsTypeId: string = '5a33fd39cb521215e4610f2a';
    public readonly surgeriesOptionTypeId: string = '592606ba188d2823198f7182';
    public readonly exerciseLevelsTypeId: string = '5a342c139c0fea39d0f67748';
    public readonly exerciseTypeId: string = '5a8b3492297816711c0d43d8';
    public readonly algorithmId: string = 'itdikhprauivtqlpzw18ktp3';
    public readonly factorImportanceId: string = environment.production ? 'ah3u6ukkkokixm0xnorlyyoy' : 'mrll3mzkt6um70mjl8qrb8nr';
    public readonly userIdleTimeOutInSec: number = 1800;
    public readonly autoLogOutIntervalTime: number = 10;
    public readonly popUpShowTime: number = 120;

    public readonly devAppId = '25692552e130916c';
    public readonly devAuthKey = '51afcdb8a47965c32faa517337225c416e683c8b';
    public readonly uatAppId = '2562727f5e920be0';
    public readonly uatAuthKey = '7c5a5c18693e0d8918284c501373d50a30b92a63';
    public readonly prodAppId = '2568761035f716a5';
    public readonly prodAuthKey = '2025d4028d1997a68097b6187cb1efbe71d222bb';
    public readonly demoAppId = '';
    public readonly demoAuthKey = '';
    public comChatAppId = '';
    public comChatAuthKey = '';
    public readonly comChatRegion = 'us';

    /**
     * Morning = 04:00 to 11:59 (4:00AM to 11:59AM) 8 hours
     * Afternoon = 12:00 to 17:59 (Noon to 5:59PM) 6 hours
     * Evening = 18:00 to 23:59 (6:00PM to 11:59PM) 6 Hours
     * Night = 00:00 to 03:59 (midnight to 3:59AM) 4 hours
     */

    constructor() {
        if (environment.production) {
            this.apiUrl = this.remoteProdUrl;
            this.comChatAppId = this.prodAppId;
            this.comChatAuthKey = this.prodAuthKey;
        } else if (environment.development) {
            this.apiUrl = this.remoteDevUrl;
            this.comChatAppId = this.devAppId;
            this.comChatAuthKey = this.devAuthKey;
        } else if(environment.qa) {
                this.apiUrl = this.qaUrl;
                this.comChatAppId = this.devAppId;
                this.comChatAuthKey = this.devAuthKey;
        } else if (environment.demo) {
            this.apiUrl = this.remoteDemoUrl;
            this.comChatAppId = this.demoAppId;
            this.comChatAuthKey = this.demoAuthKey;
        } else if (environment.stage) {
            this.apiUrl = this.stageUrl;
            this.comChatAppId = this.prodAppId;
            this.comChatAuthKey = this.prodAuthKey;
        } else if(environment.dev2){
            this.apiUrl = this.dev2Url;
            this.comChatAppId = this.uatAppId;
            this.comChatAuthKey = this.uatAuthKey;
        } else {
            this.apiUrl = this.remoteUatUrl;
            this.comChatAppId = this.uatAppId;
            this.comChatAuthKey = this.uatAuthKey;
        }
    }
}