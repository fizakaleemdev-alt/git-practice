type Student = {
  naam: string;
  umar: number;
  phone?: string;
  status: "pass" | "fail";
}

function studentKaNaamBatao(s: Student): string {
  return s.naam;
}


function showValue(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}


function getValue<T>(value: T): T {
    return value;
}