# Adversarial verifier — fixed-score B09 ratio fibre: center-zero exclusion uses score injectivity, not one-sign positivity

**Audited main:** `43e1a12cc59eeb95f484de07abb695bd5babde41`.

**Status:** the fixed-score B09 ratio-fibre theorem survives. One sentence in the nonidentity proof uses the wrong reason: a strict one-sign physical tail does not imply that the modular chord center (s=(x+y)/2) is nonzero. The remaining bank-first **signed cubic-score injectivity** supplies the required exclusion.

## 1. One-sign integers can have zero modular center

At a root-scale prime (p), two positive physical integers may satisfy
[
x+yequiv0pmod p.
]

For example at (p=17),
[
x=1,qquad y=16
]
are both positive but have
[
x+yequiv0.
]

So the implication
[
	ext{strict one-sign tail}Longrightarrow s
e0pmod p
]
is false.

## 2. What the Jacobian calculation actually leaves

Main's exact calculation treats two distinct reference chords in center-gap coordinates
[
c_i=(j_i,s_i).
]

If
[
s_1
e s_2,
]
the degree-14 Jacobian coefficient is nonzero.

If
[
s_1=s_2=s
e0
]
and (j_1
e j_2), the degree-13 coefficient is nonzero.

On the remaining slice
[
s_1=s_2=0,
]
the only additional reference relation left by the cleared (t=0) numerator is
[
oxed{
4kappa+j_1^2+j_1j_2+j_2^2=0.
}
	ag{1}
]

Main also correctly computes
[
d(c_1)-d(c_2)
=
rac{(j_1-j_2)
(4kappa+j_1^2+j_1j_2+j_2^2)}4.
	ag{2}
]

Thus for distinct reference chords, (1) is exactly
[
d(c_1)=d(c_2).
	ag{3}
]

## 3. Center-zero chord score is twice one root score

On the depressed odd cubic
[
P_kappa(X)=X^3+kappa X,
]
a center-zero chord has
[
y=-x.
]

Hence
[
oxed{
d(x,-x)
=
P_kappa(x)-P_kappa(-x)
=
2P_kappa(x).
}
	ag{4}
]

Therefore two center-zero references satisfying (3) obey
[
P_kappa(x_1)=P_kappa(x_2)
pmod p.
	ag{5}
]

## 4. Bank-first signed-score injectivity removes the remaining degeneration

The actual bank-first carrier is chosen so that distinct retained physical roots have distinct signed cubic-score classes:
[
P(x_1)
otequiv pm P(x_2)pmod p
]
unless the corresponding signed root classes coincide.

In particular (5) for two retained positive-role roots forces the same selected root class.

Thus two **distinct** clean retained center-zero chords cannot satisfy the exceptional relation (1).

Consequently
[
oxed{
mathcal J
otequiv0
}
]
for every pair of distinct clean references on the bank-first carrier, including the modular center-zero slice.

## 5. Verdict

**WITHDRAW ONLY THE REASON**
[
	ext{one-sign tail}Rightarrow s
e0pmod p.
]

**REPLACE BY**
[
s_1=s_2=0
+
mathcal Jequiv0
Rightarrow
d(c_1)=d(c_2)
Rightarrow
P(x_1)=P(x_2),
]
which contradicts the already-proved bank-first signed-score injectivity for distinct retained roots.

The generic finite-fibre theorem and its bounded exceptional score menu remain valid.
