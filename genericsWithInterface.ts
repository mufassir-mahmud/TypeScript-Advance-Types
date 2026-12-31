interface Developer<T>{
    name: string;
    salary: string;
    device:{
        brand: string;
        model: string;
        realsedYear: number;
    };
    smartWatch: T;
}
interface ChinaWatch {
    
    heartRate: boolean,
    stopWatch: boolean

}
const poorDevelopet : Developer<ChinaWatch> = {
    name: 'Mr.X',
    salary: '50000',
    device:{
        brand: 'Walton',
        model: "Kaiman",
        realsedYear: 2021
    },
    smartWatch: {
        heartRate: true,
        stopWatch: true
    }
}
console.log(poorDevelopet);
interface AppleWatch {
  heartRate: boolean,
    stopWatch: boolean,
    stepCount: boolean,
    aiFeature: boolean,
    callSupport: boolean,  
}
const richDevelopet : Developer<AppleWatch> = {
    name: 'Mr.Y',
    salary: '50000',
    device:{
        brand: 'Walton',
        model: "Kaiman",
        realsedYear: 2021
    },
    smartWatch: {
        heartRate: true,
        stopWatch: true,
        stepCount: true,
        aiFeature: true,
        callSupport: true
    }
}
console.log(richDevelopet);