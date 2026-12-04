# Fresh ordinary-defect quotient controls the true secant denominator

**Status: PROVED reduction / receiver strengthening. Scalar eighth remains OPEN.**

This note strengthens `notes/support-secant-denominator-menu-payment.md` on the genuine original two-row secant source.  It shows that one does not need to control the reduced secant denominator itself, its numerator, or any of the record-dependent prime-name vectors.  It is enough to control one anchor-dependent quotient of the companion's **ordinary linear defect**.

Work at one exact nonzero cubic level (t).  For one true row (R), write
[
d=a+v-b-u
e0,qquad Q=a^2+v^2-b^2-u^2,qquad ho=Q/d=u_0/w
]
in lowest terms, (w>0).  For a true companion (R'), write (d',Q',ho'=Q'/d'), and let the true projective secant be
[
s=rac{ho-ho'}{d-d'}=rac{h}{v}
]
in lowest terms, (v>0).  All roots, roles, exact levels and projection order are the original ones.

Put
[
A_R:=|2td|,
qquad
oxed{ e_R(R'):=rac{|d'|}{gcd(|d'|,A_R)} }.
	ag{1}
]

The main point is

[
oxed{e_R(R')mid v.}
	ag{2}
]

Thus the genuinely difficult denominator entropy is already present in an integer depending only on the anchor ((t,d)) and the companion's ordinary defect (d').

---

## 1. The fresh quotient divides the reduced secant denominator

Let
[
ho'=rac{u'}{w'}
]
be reduced, (w'>0).  Since
[
ho'=ho+s(d'-d),
]
the denominator of the right side divides
[
operatorname{lcm}(w,v).
]
Hence
[
oxed{w'midoperatorname{lcm}(w,v).}
	ag{3}
]

The exact Newton identity already used in
`original-true-moment-secant-projectors.md` gives
[
gcd(d',Q')mid 2t.
]
Because
[
w'=rac{|d'|}{gcd(|d'|,|Q'|)},
]
we obtain
[
|d'|mid |2t|,w'.
]
Combining with (3),
[
|d'|
mid
|2t|,operatorname{lcm}(w,v)
mid
|2t|,wv.
	ag{4}
]
Since the reduced denominator (w) of (Q/d) divides (|d|),
[
oxed{|d'|mid A_R,v.}
	ag{5}
]

For every prime (ell), (5) gives
[

u_ell(|d'|)
le

u_ell(A_R)+
u_ell(v).
]
Subtracting
(min(
u_ell(|d'|),
u_ell(A_R)))
proves (2) prime by prime.

No secant numerator and no CRT prime name is used.

---

## 2. Fixed fresh quotient has only (M^{o(1)}n) companions

Fix the complete anchor (R) and an integer (ege1).  If
[
e_R(R')=e,
]
put
[
g=gcd(|d'|,A_R).
]
Then
[
|d'|=eg,
qquad
gmid A_R.
	ag{6}
]

Because (A_R) has polynomial height, it has only (M^{o(1)}) divisors.  Thus a fixed (e) leaves only
[
M^{o(1)}
]
possible exact values of (d').

For each fixed exact nonzero (d'), the vertical line
[
d=d'
]
in the true ((d,Q))-moment plane contains at most
[
M^{o(1)}n
]
physical rows at level (t), by the all-degree moment-plane receiver already used in
`support-moment-plane-basepoint.md`.

Therefore
[
oxed{
#{R':e_R(R')=e}
le M^{o(1)}n.
}
	ag{7}
]

This is the same fifth-scale receiver strength as fixing the full secant denominator, but (e_R(R')) has forgotten the entire secant numerator and all prime names.

---

## 3. A multiple of the fresh quotient is enough

The useful form is stronger.  Let (B) be any positive integer for which
[
e_R(R')mid B.
]

From (6), every possible (d') has the form
[
|d'|=eg,
qquad
emid B,quad gmid A_R.
]
Hence the number of candidate exact (d')'s is at most
[
	au(B)	au(A_R).
]

Consequently, whenever
[
	au(B)=M^{o(1)}
]
(in particular when (B) has polynomial height),
[
oxed{
#{R':e_R(R')mid B}
le M^{o(1)}n.
}
	ag{8}
]

Thus a per-anchor list
[
B_{R,1},ldots,B_{R,K}
]
chosen before the unseen companion, with
[
	au(B_{R,j})=M^{o(1)},
]
pays every pair for which (e_R(R')) divides one listed (B_{R,j}).

There are at most (n^4) complete first rows, so globally this branch costs
[
oxed{
M^{o(1)}K,n^5.
}
	ag{9}
]

In particular, an (M^{o(1)})-sized menu of fresh-quotient multiples is already sufficient for the unrestricted fifth-power target.

---

## 4. Exact-value and effective-support corollaries

For one anchor (R), let (mathcal C_R) be any retained companion family and define
[
m_R(e)=#{R'inmathcal C_R:e_R(R')=e},
qquad
N_R=|mathcal C_R|.
]

Equation (7) gives
[
max_e m_R(e)le M^{o(1)}n.
	ag{10}
]
Hence
[
oxed{
sum_e m_R(e)^2
le
M^{o(1)}n,N_R,
}
	ag{11}
]
and
[
oxed{
|{e:m_R(e)>0}|
ge
M^{-o(1)}rac{N_R}{n}.
}
	ag{12}
]

Equivalently, the effective support
[
R_{m fresh}(R)
=
rac{N_R^2}{sum_e m_R(e)^2}
]
satisfies
[
oxed{
R_{m fresh}(R)
ge
M^{-o(1)}rac{N_R}{n}.
}
	ag{13}
]

Therefore any anchor carrying a genuinely superlinear companion family but escaping a short fresh-quotient menu is automatically polynomially broad in this **literal characteristic-zero integer**.

On a standard dyadic original-weight block, all retained pair weights are comparable, so (10)--(13) transfer verbatim to the weighted collision/effective-support ledger up to the usual (M^{o(1)}) dyadic factor.  No row weight is replaced or renormalized.

---

## 5. Relation to the true secant CRT marks

Write the reduced secant as (h/v).  The unconditional true secant supplier has actual primes
[
q_jmid h+lambda_jv,
qquad
q_j
mid dd'(d-d').
]

Since
[
e_R(R')mid v
]
and (e_R(R')mid |d'|), every such marked prime is a unit on the fresh quotient:
[
oxed{q_j
mid e_R(R').}
	ag{14}
]

Thus neither

- the product of the actual secant-marking primes, nor
- the product of the own-row quadratic marks

is a valid multiple certificate for (8).

This prevents a false closure: the CRT names decode the rational secant once disclosed, but they live on the numerator-side linear forms (h+lambda_jv), whereas the present receiver needs to dominate the denominator-side fresh defect.

---

## 6. What the global-pricing problem has become

The current record-dependent code problem admits the strict reduction

[
oxed{
	ext{prime/secant-vector pricing}
 Longleftarrow	ext{fresh ordinary-defect quotient pricing}.
}
]

A sufficient theorem is now:

> for every complete anchor (R), all but target-scale original companions have
> [
> e_R(R')mid B
> ]
> for one of (M^{o(1)}) integers (B) with (	au(B)=M^{o(1)}).

This statement contains no modular prime names and no secant numerator.

Conversely, if this fails on a superlinear anchor family, (12)--(13) force polynomial effective support in
[
rac{|d'|}{gcd(|d'|,|2td|)}.
]
That is the correct hard branch to feed into incidence / multiplicative-entropy machinery.

One must **not** replace this by the claim that a large fresh quotient has one power-large prime factor.  A large integer may be supported on many smaller primes.  Any such prime-factor reduction has to pay the smooth-part entropy explicitly.

---

## 7. Successor

The highest-value next step is to treat the broad-fresh branch without enumerating full prime vectors.

Two concrete targets are legal:

1. a weighted gcd/incidence theorem showing that a power-large family of fresh quotients forces an already-paid exact carrier; or
2. an operator/large-sieve theorem whose saving improves with the effective support (13), thereby paying the broad branch directly.

The denominator numerator, the actual (q_j)-vector and the projection order should remain untouched until such a theorem needs them.

No global `STATUS.md` or `HANDOFF.md` edit is made.
