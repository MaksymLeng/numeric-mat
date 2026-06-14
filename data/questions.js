window.QUESTIONS = [
  {
    "id": "newton-iteration",
    "type": "fill",
    "source": "Foto H/I",
    "topic": "Numerické metódy",
    "question": "Iteračný vzťah pre riešenie rovnice f(x)=0 Newtonovou metódou je ...",
    "answer": "x_{k+1}=x_k - f(x_k)/f′(x_k)",
    "aliases": [
      "x(n+1)=x(n)-f(x(n))/f'(x(n))",
      "x_{n+1}=x_n-f(x_n)/f'(x_n)",
      "xk+1=xk-f(xk)/f'(xk)"
    ],
    "contains": [
      [
        "x",
        "f(",
        "/",
        "f'"
      ]
    ],
    "explain": "Newtonova metóda ide po dotyčnici: nový bod je starý bod mínus hodnota funkcie delená deriváciou."
  },
  {
    "id": "newton-start",
    "type": "fill",
    "source": "Foto B",
    "topic": "Numerické metódy",
    "question": "Štartovací bod sa pre riešenie rovnice f(x)=0 Newtonovou metódou volíme na základe podmienky ...",
    "answer": "f(x₀)·f″(x₀) > 0",
    "aliases": [
      "f(x0)*f''(x0)>0",
      "f(x_0) f''(x_0)>0",
      "f(a)f''(a)>0 alebo f(b)f''(b)>0"
    ],
    "contains": [
      [
        "f(x0)",
        "f''(x0)",
        ">0"
      ],
      [
        "f(x_0)",
        "f''(x_0)",
        ">0"
      ]
    ],
    "explain": "Vyberá sa kraj intervalu, kde má funkcia a druhá derivácia rovnaké znamienko. Vtedy Newtonove iterácie lepšie konvergujú."
  },
  {
    "id": "root-sign",
    "type": "fill",
    "source": "Foto C/I",
    "topic": "Numerické metódy",
    "question": "Ak má rovnica f(x)=0 aspoň jeden koreň v intervale (a,b), potom pre funkčné hodnoty platí ...",
    "answer": "f(a)·f(b) < 0",
    "aliases": [
      "f(a)f(b)<0",
      "f(a)*f(b)<0"
    ],
    "contains": [
      [
        "f(a)",
        "f(b)",
        "<0"
      ]
    ],
    "explain": "Bolzanova veta: pri spojitej funkcii opačné znamienka na krajoch intervalu garantujú koreň vnútri."
  },
  {
    "id": "one-root-condition",
    "type": "fill",
    "source": "Foto H",
    "topic": "Numerické metódy",
    "question": "Rovnica f(x)=0 má práve jeden koreň v intervale (a,b), ak platí ...",
    "answer": "f(a)·f(b)<0 a f′(x) nemení znamienko na (a,b)",
    "aliases": [
      "f(a)f(b)<0 a f'(x) ma stale znamienko",
      "f(a)*f(b)<0, f je monotonna"
    ],
    "contains": [
      [
        "f(a)",
        "f(b)",
        "<0",
        "f'"
      ],
      [
        "f(a)",
        "f(b)",
        "<0",
        "monot"
      ]
    ],
    "explain": "Opačné znamienka dajú existenciu koreňa; monotónnosť / nemenné znamienko derivácie dá jednoznačnosť."
  },
  {
    "id": "root-even-mcq",
    "type": "choice",
    "source": "Foto test",
    "topic": "Numerické metódy",
    "question": "Ak platí f(a)·f(b)>0, potom ...",
    "options": [
      "rovnica f(x)=0 nemá riešenie v intervale (a,b)",
      "rovnica f(x)=0 má práve jedno riešenie v intervale (a,b)",
      "rovnica f(x)=0 môže mať len párny počet koreňov v intervale (a,b)",
      "rovnica f(x)=0 môže mať len nepárny počet koreňov v intervale (a,b)"
    ],
    "answer": [
      2
    ],
    "explain": "Rovnaké znamienka na krajoch znamenajú, že počet prechodov cez os je typicky párny alebo nulový. Pozor: bez ďalších predpokladov môžu existovať dotykové korene."
  },
  {
    "id": "contractive-lambda",
    "type": "choice",
    "source": "Foto test",
    "topic": "Numerické metódy",
    "question": "Funkcia φ(x) je kontraktívna na intervale (a,b), ak pre λ=max|φ′(x)| platí ...",
    "options": [
      "λ > 1",
      "λ = 1",
      "λ < 1",
      "λ = 0"
    ],
    "answer": [
      2
    ],
    "explain": "Kontrakcia musí skracovať vzdialenosti, preto Lipschitzova konštanta λ musí byť menšia ako 1."
  },
  {
    "id": "bisection-count",
    "type": "fill",
    "source": "Foto B",
    "topic": "Numerické metódy",
    "question": "Pri dichotomickej metóde s presnosťou ε pre počet delení intervalu (a,b) platí n ≥ ...",
    "answer": "n ≥ log₂((b−a)/ε)",
    "aliases": [
      "n>=log2((b-a)/epsilon)",
      "n >= ln((b-a)/eps)/ln2",
      "n ≥ log2((b-a)/eps)"
    ],
    "contains": [
      [
        "n",
        ">=",
        "log",
        "b-a",
        "eps"
      ]
    ],
    "explain": "Po n deleniach má interval dĺžku (b−a)/2ⁿ. Chceme, aby bola najviac ε, preto n ≥ log₂((b−a)/ε)."
  },
  {
    "id": "trapezoid-error",
    "type": "fill",
    "source": "Foto C",
    "topic": "Numerické metódy",
    "question": "Napíšte vzorec pre určenie maximálnej chyby pri výpočte určitého integrálu lichobežníkovou metódou.",
    "answer": "|R_T| ≤ ((b−a)/12)·h²·max|f″(x)|",
    "aliases": [
      "Rt <= (b-a)/12*h^2*M2",
      "M2*(b-a)*h^2/12",
      "(b-a)^3/(12n^2)*M2"
    ],
    "contains": [
      [
        "b-a",
        "12",
        "h",
        "2"
      ],
      [
        "b-a",
        "n",
        "12",
        "m2"
      ]
    ],
    "explain": "Pre zložené lichobežníkové pravidlo chyba rastie s maximom druhej derivácie a s h²."
  },
  {
    "id": "simpson-error",
    "type": "fill",
    "source": "Foto H/I",
    "topic": "Numerické metódy",
    "question": "Maximálna chyba pri výpočte určitého integrálu Simpsonovou metódou je ...",
    "answer": "|R_S| ≤ ((b−a)/180)·h⁴·max|f⁽⁴⁾(x)|",
    "aliases": [
      "Rs <= (b-a)/180*h^4*M4",
      "M4*(b-a)*h^4/180",
      "(b-a)^5/2880*M4"
    ],
    "contains": [
      [
        "b-a",
        "180",
        "h",
        "4"
      ],
      [
        "2880",
        "m4"
      ]
    ],
    "explain": "Pri zloženej Simpsonovej metóde chyba závisí od štvrtej derivácie a klesá ako h⁴. Pre jednoduché Simpsonovo pravidlo sa často píše (b−a)^5·M4/2880."
  },
  {
    "id": "disjoint-events",
    "type": "fill",
    "source": "Foto H/I/C",
    "topic": "Pravdepodobnosť",
    "question": "Nech A, B sú nezlučiteľné javy. Potom P(A∩B)=..., P(A∪B)=...",
    "answer": "P(A∩B)=0; P(A∪B)=P(A)+P(B)",
    "aliases": [
      "P(A∩B)=0, P(A∪B)=P(A)+P(B)",
      "P(A prienik B)=0; P(A zjednotenie B)=P(A)+P(B)"
    ],
    "contains": [
      [
        "p(a∩b)=0"
      ],
      [
        "p(a",
        "b)=0",
        "p(a)+p(b)"
      ]
    ],
    "explain": "Nezlučiteľné javy nemôžu nastať spolu, preto ich prienik má nulovú pravdepodobnosť a zjednotenie sa len sčíta."
  },
  {
    "id": "union-general",
    "type": "fill",
    "source": "Foto B",
    "topic": "Pravdepodobnosť",
    "question": "Nech A, B sú ľubovoľné dva javy. Pravdepodobnosť zjednotenia je daná vzťahom ...",
    "answer": "P(A∪B)=P(A)+P(B)−P(A∩B)",
    "aliases": [
      "P(AUB)=P(A)+P(B)-P(A∩B)",
      "P(A alebo B)=P(A)+P(B)-P(A a B)"
    ],
    "contains": [
      [
        "p(a",
        "p(b",
        "-",
        "p(a∩b)"
      ]
    ],
    "explain": "Súčet P(A)+P(B) počíta prienik dvakrát, preto ho raz odpočítame."
  },
  {
    "id": "system-hypotheses",
    "type": "fill",
    "source": "Foto B",
    "topic": "Pravdepodobnosť",
    "question": "Nech H₁,H₂,...,Hₙ je systém hypotéz. Potom platí P(∪Hᵢ)=... a pre i≠j platí P(Hᵢ∩Hⱼ)=...",
    "answer": "P(∪Hᵢ)=1; P(Hᵢ∩Hⱼ)=0 pre i≠j",
    "aliases": [
      "P(union Hi)=1 a P(Hi∩Hj)=0",
      "úplný systém: súčet pravdepodobností je 1 a prieniky sú nulové"
    ],
    "contains": [
      [
        "=1",
        "=0"
      ],
      [
        "union",
        "1",
        "∩",
        "0"
      ]
    ],
    "explain": "Systém hypotéz tvorí úplný rozklad priestoru: jedna z hypotéz nastane a dve rôzne nemôžu nastať naraz."
  },
  {
    "id": "intersection-mcq",
    "type": "choice",
    "source": "Foto test",
    "topic": "Pravdepodobnosť",
    "question": "Prienik javov A, B znamená, že ...",
    "options": [
      "nastane aspoň jeden z javov A, B",
      "nastanú obidva javy A, B",
      "žiadny z javov A, B nenastane",
      "nastane práve jeden z javov A, B"
    ],
    "answer": [
      1
    ],
    "explain": "Prienik A∩B znamená súčasné nastatie A aj B."
  },
  {
    "id": "conditional-prob",
    "type": "choice",
    "source": "Foto test",
    "topic": "Pravdepodobnosť",
    "question": "Podmienená pravdepodobnosť P(A|B) je definovaná ako ...",
    "options": [
      "P(A)/P(B)",
      "P(A∩B)/P(B)",
      "P(A∩B)/P(A)",
      "P(A∪B)/P(B)"
    ],
    "answer": [
      1
    ],
    "explain": "Ak už vieme, že nastal jav B, vzorka sa zúži na B, preto delíme P(A∩B) pravdepodobnosťou P(B)."
  },
  {
    "id": "cdf-definition",
    "type": "fill",
    "source": "Foto H",
    "topic": "Náhodné premenné",
    "question": "Distribučná funkcia všeobecne, pre ľubovoľnú premennú, je definovaná vzťahom ...",
    "answer": "F(x)=P(X≤x)",
    "aliases": [
      "F(x)=P(X<=x)",
      "F(x)=P(X<x)"
    ],
    "contains": [
      [
        "f(x)=p(x<=x)"
      ],
      [
        "f(x)=p(x<x)"
      ]
    ],
    "explain": "Distribučná funkcia udáva pravdepodobnosť, že náhodná premenná neprekročí hodnotu x."
  },
  {
    "id": "cdf-prob-interval",
    "type": "fill",
    "source": "Foto C/I",
    "topic": "Náhodné premenné",
    "question": "Doplňte vzťah: P(x₁ < X ≤ x₂)=...",
    "answer": "F(x₂)−F(x₁)",
    "aliases": [
      "F(x2)-F(x1)",
      "F(x_2)-F(x_1)"
    ],
    "contains": [
      [
        "f(x2)",
        "-",
        "f(x1)"
      ]
    ],
    "explain": "CDF kumuluje pravdepodobnosť zľava, takže pravdepodobnosť intervalu je rozdiel dvoch hodnôt distribučnej funkcie."
  },
  {
    "id": "cdf-limits",
    "type": "fill",
    "source": "Foto H/I",
    "topic": "Náhodné premenné",
    "question": "Doplňte: lim_{x→−∞} F(x)=..., lim_{x→+∞} F(x)=...",
    "answer": "0 a 1",
    "aliases": [
      "0,1",
      "lim -inf = 0; lim +inf = 1"
    ],
    "contains": [
      [
        "0",
        "1"
      ]
    ],
    "explain": "Naľavo od všetkých hodnôt je kumulovaná pravdepodobnosť 0; napravo od všetkých hodnôt je 1."
  },
  {
    "id": "cdf-density-F",
    "type": "fill",
    "source": "Foto B/C",
    "topic": "Náhodné premenné",
    "question": "Vzťah medzi distribučnou funkciou a hustotou pravdepodobnosti spojitej náhodnej premennej je: F(x)=...",
    "answer": "F(x)=∫_{−∞}^{x} f(t)dt",
    "aliases": [
      "F(x)=integral -inf to x f(t)dt",
      "F(x)=∫(-∞,x)f(t)dt"
    ],
    "contains": [
      [
        "f(x)=∫"
      ],
      [
        "-inf",
        "x",
        "f(t)"
      ]
    ],
    "explain": "Distribučná funkcia je plocha pod hustotou od −∞ po x."
  },
  {
    "id": "cdf-density-f",
    "type": "fill",
    "source": "Foto H/I",
    "topic": "Náhodné premenné",
    "question": "Vzťah medzi distribučnou funkciou a hustotou pravdepodobnosti spojitej náhodnej premennej je: f(x)=...",
    "answer": "f(x)=F′(x)",
    "aliases": [
      "f(x)=F'(x)",
      "derivácia F(x)"
    ],
    "contains": [
      [
        "f(x)=f'"
      ],
      [
        "deriv"
      ]
    ],
    "explain": "Hustota je derivácia distribučnej funkcie tam, kde derivácia existuje."
  },
  {
    "id": "density-condition",
    "type": "choice",
    "source": "Foto test",
    "topic": "Náhodné premenné",
    "question": "Hustota pravdepodobnosti musí spĺňať ...",
    "options": [
      "∫_{−∞}^{∞} f(x)dx ≤ 1",
      "∫_{−∞}^{∞} f(x)dx = 1",
      "f(x)>0 pre každé x∈R",
      "∫_0^1 f(x)dx = 1"
    ],
    "answer": [
      1
    ],
    "explain": "Hustota musí byť nezáporná a celková plocha pod krivkou musí byť 1. Z ponúknutých možností je správne hlavne ∫ f = 1."
  },
  {
    "id": "continuous-mean",
    "type": "fill",
    "source": "Foto C/I",
    "topic": "Štatistika",
    "question": "Stredná hodnota spojitej náhodnej premennej je definovaná vzťahom ...",
    "answer": "E(X)=∫_{−∞}^{∞} x f(x)dx",
    "aliases": [
      "E(X)=integral x f(x) dx",
      "∫ x f(x)dx"
    ],
    "contains": [
      [
        "e(x)",
        "∫",
        "x",
        "f(x)"
      ]
    ],
    "explain": "Pri spojitej premennej sa hodnoty vážia hustotou pravdepodobnosti."
  },
  {
    "id": "discrete-mean",
    "type": "fill",
    "source": "Foto C",
    "topic": "Štatistika",
    "question": "Stredná hodnota diskrétnej náhodnej premennej je daná vzťahom ...",
    "answer": "E(X)=Σ xᵢpᵢ",
    "aliases": [
      "E(X)=sum xi*pi",
      "E(X)=Σxi pi"
    ],
    "contains": [
      [
        "e(x)",
        "Σ",
        "x",
        "p"
      ]
    ],
    "explain": "Pri diskrétnej premennej sčítame hodnoty xᵢ násobené ich pravdepodobnosťami pᵢ."
  },
  {
    "id": "continuous-variance",
    "type": "fill",
    "source": "Foto B/C",
    "topic": "Štatistika",
    "question": "Disperzia spojitej náhodnej premennej je definovaná vzťahom ...",
    "answer": "D(X)=∫_{−∞}^{∞}(x−E(X))² f(x)dx",
    "aliases": [
      "D(X)=E(X^2)-[E(X)]^2",
      "∫(x-E(X))^2 f(x)dx"
    ],
    "contains": [
      [
        "d(x)",
        "∫",
        "x-e(x)",
        "2",
        "f(x)"
      ],
      [
        "e(x^2)",
        "e(x)",
        "2"
      ]
    ],
    "explain": "Rozptyl je očakávaná štvorcová odchýlka od strednej hodnoty."
  },
  {
    "id": "constant-rv",
    "type": "fill",
    "source": "Foto C",
    "topic": "Štatistika",
    "question": "Nech X=a je konštanta. Potom platí: E(X)=..., D(X)=...",
    "answer": "E(X)=a; D(X)=0",
    "aliases": [
      "a,0",
      "E(X)=a D(X)=0"
    ],
    "contains": [
      [
        "a",
        "0"
      ]
    ],
    "explain": "Konštantná náhodná premenná nemá rozptyl, lebo sa nemení."
  },
  {
    "id": "standardization",
    "type": "fill",
    "source": "Foto C/I",
    "topic": "Štatistika",
    "question": "Normalizovaná náhodná premenná k náhodnej premennej X je premenná Y=...",
    "answer": "Y=(X−E(X))/σ(X)",
    "aliases": [
      "Y=(X-mu)/sigma",
      "Y=(X-μ)/σ",
      "(X-E(X))/sigma(X)"
    ],
    "contains": [
      [
        "y=",
        "x-",
        "/",
        "σ"
      ],
      [
        "y=",
        "x-e(x)",
        "/"
      ]
    ],
    "explain": "Odčítame strednú hodnotu a delíme smerodajnou odchýlkou, aby nová premenná mala stred 0 a odchýlku 1."
  },
  {
    "id": "normal-standard",
    "type": "fill",
    "source": "Foto C",
    "topic": "Štatistika",
    "question": "Normalná náhodná premenná k X~N(μ,σ²) je Y=...",
    "answer": "Y=(X−μ)/σ",
    "aliases": [
      "(X-mu)/sigma",
      "Y=(X-μ)/σ"
    ],
    "contains": [
      [
        "x-μ",
        "/σ"
      ],
      [
        "x-mu",
        "sigma"
      ]
    ],
    "explain": "Štandardizácia normálneho rozdelenia prevedie X~N(μ,σ²) na Y~N(0,1)."
  },
  {
    "id": "standard-mean-sigma",
    "type": "fill",
    "source": "Foto B",
    "topic": "Štatistika",
    "question": "Nech Y je normovaná náhodná premenná. Potom pre strednú hodnotu a smerodajnú odchýlku platí ...",
    "answer": "E(Y)=0; σ(Y)=1",
    "aliases": [
      "E(Y)=0, sigma(Y)=1",
      "0 a 1"
    ],
    "contains": [
      [
        "0",
        "1"
      ]
    ],
    "explain": "Normovaná premenná má nulový priemer a jednotkovú smerodajnú odchýlku."
  },
  {
    "id": "exp-cdf",
    "type": "fill",
    "source": "Foto I",
    "topic": "Rozdelenia",
    "question": "Distribučná funkcia pri exponenciálnom rozdelení je F(x)=...",
    "answer": "F(x)=0 pre x<0; F(x)=1−e^{−λx} pre x≥0",
    "aliases": [
      "1-e^(-lambda x)",
      "F(x)=1-exp(-lambda*x)"
    ],
    "contains": [
      [
        "1",
        "e",
        "-λx"
      ],
      [
        "1",
        "exp",
        "lambda"
      ]
    ],
    "explain": "Exponenciálne rozdelenie je na nezáporných hodnotách. CDF rastie od 0 k 1 podľa 1−e^{-λx}."
  },
  {
    "id": "exp-density",
    "type": "fill",
    "source": "Foto B/C",
    "topic": "Rozdelenia",
    "question": "Hustota pravdepodobnosti pri exponenciálnom rozdelení je definovaná vzťahom ...",
    "answer": "f(x)=λe^{−λx}, x≥0; inak 0",
    "aliases": [
      "lambda e^(-lambda x)",
      "f(x)=λ exp(-λx)"
    ],
    "contains": [
      [
        "λ",
        "e",
        "-λx"
      ],
      [
        "lambda",
        "exp"
      ]
    ],
    "explain": "Parameter λ je intenzita. Hustota je kladná len pre x≥0."
  },
  {
    "id": "binomial-pmf",
    "type": "fill",
    "source": "Foto H",
    "topic": "Rozdelenia",
    "question": "Pravdepodobnostná funkcia pri binomickom rozdelení je f(x)=P(X=x)=...",
    "answer": "C(n,x)p^x(1−p)^{n−x}",
    "aliases": [
      "binom(n,x)p^x(1-p)^(n-x)",
      "n choose x p^x q^(n-x)"
    ],
    "contains": [
      [
        "p^x",
        "1-p",
        "n-x"
      ],
      [
        "n",
        "x",
        "p",
        "n-x"
      ]
    ],
    "explain": "Binomické rozdelenie počíta počet úspechov x v n nezávislých pokusoch s pravdepodobnosťou úspechu p."
  },
  {
    "id": "binomial-mean",
    "type": "fill",
    "source": "Foto I",
    "topic": "Rozdelenia",
    "question": "Pre náhodnú premennú X, ktorá sa riadi binomickým rozdelením, platí: E(X)=...",
    "answer": "E(X)=np",
    "aliases": [
      "np",
      "n*p"
    ],
    "contains": [
      [
        "n",
        "p"
      ]
    ],
    "explain": "Pri n pokusoch s pravdepodobnosťou úspechu p je očakávaný počet úspechov n·p."
  },
  {
    "id": "poisson-pmf",
    "type": "fill",
    "source": "Foto B",
    "topic": "Rozdelenia",
    "question": "Pravdepodobnostná funkcia pre náhodnú premennú s Poissonovým rozdelením je definovaná vzťahom ...",
    "answer": "P(X=x)=e^{−λ}λ^x/x!, x=0,1,2,...",
    "aliases": [
      "e^(-lambda)*lambda^x/x!",
      "λ^x e^{-λ}/x!"
    ],
    "contains": [
      [
        "λ^x",
        "e",
        "x!"
      ],
      [
        "lambda",
        "x!",
        "e"
      ]
    ],
    "explain": "Poissonovo rozdelenie modeluje počet udalostí v intervale pri intenzite λ."
  },
  {
    "id": "freq-mean",
    "type": "fill",
    "source": "Foto C",
    "topic": "Štatistika",
    "question": "Výberový priemer pri triedení početností vypočítame podľa vzťahu ...",
    "answer": "x̄=(1/n)Σ nᵢxᵢ",
    "aliases": [
      "xbar=sum ni xi / n",
      "x̄=Σnixi/n"
    ],
    "contains": [
      [
        "Σ",
        "n",
        "x",
        "/n"
      ],
      [
        "sum",
        "ni",
        "xi",
        "n"
      ]
    ],
    "explain": "Každú hodnotu xᵢ násobíme jej početnosťou nᵢ a delíme celkovým počtom n."
  },
  {
    "id": "modified-sample-variance",
    "type": "fill",
    "source": "Foto B/H/C",
    "topic": "Štatistika",
    "question": "Modifikovaný výberový rozptyl pri triedení početností vypočítame podľa vzťahu ...",
    "answer": "s²=(1/(n−1))Σ nᵢ(xᵢ−x̄)²",
    "aliases": [
      "s^2=1/(n-1)*sum ni(xi-xbar)^2",
      "1/(n-1) Σ ni (xi-xbar)^2"
    ],
    "contains": [
      [
        "n-1",
        "Σ",
        "x",
        "x̄",
        "2"
      ],
      [
        "n-1",
        "sum",
        "xi-xbar",
        "2"
      ]
    ],
    "explain": "Používa sa delenie n−1, lebo ide o výberový/modifikovaný rozptyl."
  },
  {
    "id": "bernoulli-theorem",
    "type": "fill",
    "source": "Foto C",
    "topic": "Pravdepodobnosť",
    "question": "Napíšte Bernoulliho vetu celé znenie, nie iba vzorec.",
    "answer": "Pri nezávislých opakovaniach pokusu s pravdepodobnosťou úspechu p sa relatívna početnosť m/n blíži k p: pre každé ε>0 platí lim_{n→∞}P(|m/n−p|<ε)=1.",
    "aliases": [
      "lim P(|m/n-p|<epsilon)=1",
      "relativna pocetnost konverguje k pravdepodobnosti"
    ],
    "contains": [
      [
        "m/n",
        "p",
        "ε",
        "1"
      ],
      [
        "relativ",
        "pocetnost",
        "pravdepodobnost"
      ]
    ],
    "explain": "Je to zákon veľkých čísel pre Bernoulliho pokusy: čím viac opakovaní, tým bližšie je frekvencia úspechu ku skutočnej pravdepodobnosti."
  },
  {
    "id": "dice-events",
    "type": "fill",
    "source": "Foto C",
    "topic": "Pravdepodobnosť",
    "question": "Pri pokuse „hod kockou“ napíšte dva príklady elementárnych javov a dva príklady zložených javov.",
    "answer": "Elementárne: {1}, {6}. Zložené: párne číslo {2,4,6}, číslo väčšie ako 3 {4,5,6}.",
    "aliases": [
      "elementarne {1},{6}; zlozene parne {2,4,6}, vacsie ako 3 {4,5,6}"
    ],
    "contains": [
      [
        "1",
        "6",
        "2",
        "4"
      ],
      [
        "parne",
        "vacsie"
      ]
    ],
    "explain": "Elementárny jav má jeden výsledok. Zložený jav obsahuje viac elementárnych výsledkov."
  },
  {
    "id": "simple-iteration-stopping-criterion",
    "type": "choice",
    "source": "Foto A8 Q1",
    "topic": "Numerické metódy",
    "question": "Aké zastavovacie kritérium by ste použili pri metóde prostej iterácie na riešenie nelineárnej rovnice f(x)=0 s presnosťou ε>0, kde cₖ je k-ta aproximácia koreňa c na intervale separácie (a,b)?",
    "options": [
      "f′(cₖ)·f″(cₖ)<ε",
      "|bₖ−aₖ|<2ε",
      "f(b)·f(a)<0",
      "f(cₖ−ε)·f(cₖ+ε)<0"
    ],
    "answer": [
      3
    ],
    "explain": "Ak sa hodnoty funkcie v bodoch cₖ−ε a cₖ+ε líšia znamienkom, koreň leží v ε-okolí aproximácie cₖ."
  },
  {
    "id": "regula-falsi-convergence",
    "type": "choice",
    "source": "Foto A8 Q2",
    "topic": "Numerické metódy",
    "question": "Rozhodnite, ktoré z tvrdení je pravdivé: Metóda Regula-falsi na riešenie nelineárnych rovníc s jednou neznámou f(x)=0 na intervale separácie (a,b) ...",
    "options": [
      "vždy konverguje ku koreňu c∈(a,b)",
      "môže divergovať",
      "diverguje, ak funkcia f má na (a,b) lokálne minimum",
      "konverguje ku koreňu c∈(a,b), ak je f nepárna"
    ],
    "answer": [
      0
    ],
    "explain": "Na intervale separácie so zmenou znamienka a spojitosťou metóda regula falsi zachováva koreň v intervale a konverguje k nemu."
  },
  {
    "id": "column-diagonally-dominant-matrix",
    "type": "fill",
    "source": "Foto A8 Q3",
    "topic": "Numerické metódy",
    "question": "Doplňte definíciu: Maticu A nazývame ..., ak je splnená podmienka Σ_{i=1,i≠j}^{n}|aᵢⱼ| < |aⱼⱼ|, ∀j=1,2,...,n.",
    "answer": "stĺpcovo diagonálne dominantná",
    "aliases": [
      "stlpcovo diagonalne dominantna",
      "stĺpcovo dominantná",
      "stĺpcovo diagonálne dominantnú"
    ],
    "contains": [
      [
        "stlpc",
        "diagonal",
        "dominant"
      ],
      [
        "stĺpc",
        "diagon",
        "dominant"
      ]
    ],
    "explain": "Pre pevné j sa sčítajú prvky v j-tom stĺpci mimo diagonály, preto ide o stĺpcovú diagonálnu dominanciu."
  },
  {
    "id": "absolute-error-difference-digits",
    "type": "choice",
    "source": "Foto A8 Q4",
    "topic": "Numerické metódy",
    "question": "Ak máme reálne čísla x a y a ich aproximácie x^(d₁) a y^(d₂), kde d₁=3 a d₂=1, potom pre odhad absolútnej chyby rozdielu (x^(d₁)−y^(d₂)) platí:",
    "options": [
      "ER(x^(d₁)−y^(d₂)) ≤ 0,0495",
      "ER(x^(d₁)−y^(d₂)) ≤ 1/2·10⁻⁴",
      "ER(x^(d₁)−y^(d₂)) ≤ 0,0505",
      "ER(x^(d₁)−y^(d₂)) ≤ 0,099"
    ],
    "answer": [
      2
    ],
    "explain": "Chyba rozdielu sa odhaduje súčtom chýb: 0,5·10⁻³ + 0,5·10⁻¹ = 0,0005 + 0,05 = 0,0505."
  },
  {
    "id": "banach-fixed-point-error-estimate",
    "type": "fill",
    "source": "Foto A8 Q5",
    "topic": "Numerické metódy",
    "question": "Doplňte tvrdenie: Pre kontraktívne zobrazenie g:P→P z Banachovej vety o pevnom bode s konštantou ..., platí odhad ρ(x*,xₖ) ≤ λᵏ/(1−λ) · ρ(x₀,x₁).",
    "answer": "λ∈(0,1)",
    "aliases": [
      "lambda in (0,1)",
      "λ ∈ (0,1)",
      "0<λ<1",
      "lambda∈(0,1)"
    ],
    "contains": [
      [
        "lambda",
        "0",
        "1"
      ],
      [
        "λ",
        "0",
        "1"
      ]
    ],
    "explain": "Kontraktívne zobrazenie má Lipschitzovu/kontrakčnú konštantu λ menšiu ako 1 a väčšiu alebo rovnú 0; v teste je doplnené λ∈(0,1)."
  },
  {
    "id": "newton-error-estimate-m1",
    "type": "choice",
    "source": "Foto A8 Q6",
    "topic": "Numerické metódy",
    "question": "Pre odhad chyby k-tej aproximácie x^(k) koreňa c rovnice f(x)=0 získanej Newtonovou metódou na intervale separácie I=(a,b) platí |c−x^(k)| ≤ |f(x^(k))|/m₁, kde:",
    "options": [
      "m₁ = min_{x∈I}|f′(x)|",
      "f′(a)·f′(b)<0",
      "|f′(x)|<0 pre všetky x∈(a,b)",
      "0<m₁≤|f′(x)| pre všetky x∈I"
    ],
    "answer": [
      0,
      3
    ],
    "explain": "m₁ je kladná dolná hranica pre |f′(x)| na intervale I; typicky m₁ = min_{x∈I}|f′(x)|, teda 0<m₁≤|f′(x)| pre všetky x∈I."
  },
  {
    "id": "same-sign-root-statement-truefalse",
    "type": "choice",
    "source": "Foto A8 Q7",
    "topic": "Numerické metódy",
    "question": "Rozhodnite, či tvrdenie je pravdivé: Ak je f spojitá na (a,b)⊆D(f) a súčasne f(a)·f(b)>0, potom na intervale (a,b) existuje aspoň jeden koreň rovnice f(x)=0, alebo v danom intervale nie je žiaden koreň.",
    "options": [
      "ÁNO",
      "NIE"
    ],
    "answer": [
      1
    ],
    "explain": "Podľa označenia na fotke je správne NIE. Praktická poučka: pri f(a)·f(b)>0 nevieme koreň garantovať; môže byť 0 alebo párny počet koreňov."
  },
  {
    "id": "newton-convex-required-truefalse",
    "type": "choice",
    "source": "Foto A8 Q8",
    "topic": "Numerické metódy",
    "question": "Rozhodnite, či tvrdenie je pravdivé: Newtonova metóda na riešenie nelineárnej rovnice f(x)=0 vyžaduje na vstupe rýdzo konvexnú funkciu f na intervale separácie (a,b).",
    "options": [
      "ÁNO",
      "NIE"
    ],
    "answer": [
      1
    ],
    "explain": "Newtonova metóda potrebuje vhodný počiatočný bod a derivovateľnosť; rýdza konvexnosť nie je všeobecná nutná podmienka."
  },
  {
    "id": "newton-divergence-situation",
    "type": "fill",
    "source": "Foto A8 Q9",
    "topic": "Numerické metódy",
    "question": "Popíšte situáciu, keď Newtonova metóda bude divergovať na intervale separácie.",
    "answer": "Divergovať môže pri nevhodne zvolenom x₀, pri oscilovaní iterácií, pri inflexnom bode alebo pri lokálnom minime/maxime, kde tangenty vedú mimo koreňa/intervalu.",
    "aliases": [
      "nevhodny x0, oscilacia, inflexny bod, lokalne minimum alebo maximum",
      "nespravne zvoleny pociatocny bod"
    ],
    "contains": [
      [
        "x0"
      ],
      [
        "inflex"
      ],
      [
        "minimum"
      ],
      [
        "maximum"
      ],
      [
        "oscil"
      ]
    ],
    "explain": "Newtonova metóda je citlivá na počiatočný bod. Ak tangenta posiela ďalšiu iteráciu preč od koreňa alebo iterácie oscilujú, metóda nemusí konvergovať."
  },
  {
    "id": "roots-line-minus-exponential",
    "type": "fill",
    "source": "Foto A8 Q10",
    "topic": "Numerické metódy",
    "question": "Koľko koreňov môže mať rovnica (ax+b)−c·eˣ=0, kde a≠0 a c≠0?",
    "answer": "Môže mať 0, 1 alebo 2 korene; najviac 2.",
    "aliases": [
      "0,1 alebo 2",
      "najviac 2 korene",
      "dva, jeden alebo ziadny"
    ],
    "contains": [
      [
        "0",
        "1",
        "2"
      ],
      [
        "najviac",
        "2"
      ]
    ],
    "explain": "Rovnicu možno chápať ako priesečníky priamky ax+b a exponenciály c·eˣ. Priamka a exponenciála sa môžu nepretínať, dotýkať sa alebo pretínať v dvoch bodoch."
  }
];
