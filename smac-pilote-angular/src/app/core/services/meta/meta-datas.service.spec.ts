import {TestBed} from '@angular/core/testing';

import {MetaDatasService} from './meta-datas.service';

describe('MetaDatasService', () => {
    let service: MetaDatasService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(MetaDatasService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
