# Adversarial verifier — two-sided rich modular curves do not exactify from one prime

**Audited frontier:** the current B09/A02 boundary-square critical-incidence branch and the main two-sided modular-factor strengthening.

**Status:** exact countermodel to automatic one-prime exactification. The modular incidence theorems themselves survive. What is false is any shortcut from a rich left/right bounded-degree factor at one prime to a characteristic-zero carrier without a coefficient-height or cross-prime consistency theorem.

The newest moving-denominator branch correctly reduces a dangerous common-boundary critical square to one of two modular alternatives. In the non-identically-critical alternative, one bounded-degree right curve
\[
\Gamma_q
\]
contains many actual right chords and divides the specialized critical polynomial for many actual \((\text{center},\text{left})\) pairs. Main then strengthens the fixed-outer version to a two-sided modular factor:
many left chords lie on another bounded-degree modular curve.

That is a real reduction. It is not yet an exact carrier.

The obstruction below already occurs for a fixed degree-two integer polynomial independent of the prime.

---

## 1. A fixed integer polynomial with prime-dependent two-sided modular factors

Let
\[
N(X,Y)=Y^2-2X^2
\]
and define the fixed four-variable polynomial
\[
\boxed{
F(\ell_1,\ell_2;r_1,r_2)
=
N(r_1,r_2)+N(\ell_1,\ell_2).
}
\tag{1}
\]

Take any prime
\[
q\equiv \pm1\pmod 8.
\]
Then \(2\) is a quadratic residue modulo \(q\). Choose a square root
\[
a_q^2\equiv2\pmod q
\]
with
\[
q/2\le a_q<q
\]
(by replacing one root by its negative if necessary).

Over \(\mathbf F_q\), define the two lines
\[
\Lambda_q:
\ell_2=a_q\ell_1,
\qquad
\Gamma_q:
r_2=a_qr_1.
\tag{2}
\]

For every \(\ell\in\Lambda_q\),
\[
N(\ell)\equiv0\pmod q,
\]
hence
\[
F_\ell(r)
=
N(r)+N(\ell)
\equiv
N(r)
=
(r_2-a_qr_1)(r_2+a_qr_1)
\pmod q.
\tag{3}
\]

Therefore the same irreducible right component
\[
g_q(r)=r_2-a_qr_1
\tag{4}
\]
divides \(F_\ell\) for **every** left point on \(\Lambda_q\).

So the current shared-component conclusion can be saturated with
\[
|L\cap\Lambda_q|=K,
\qquad
|R\cap\Gamma_q|=K.
\tag{5}
\]

For the full boundary-square parameter count, simply let the polynomial be independent of the center variable and take any \(K\) center states. Then
\[
t_{\Gamma_q}=K^2,
\qquad
m_{\Gamma_q}=K,
\tag{6}
\]
which is stronger than the current popular-component thresholds.

This lies in the **non-identically-critical** branch: for every fixed \(\ell\), \(F_\ell(r)\) is a genuine nonzero quadratic polynomial in \(r\).

---

## 2. There is no characteristic-zero one-port factor

Polynomial (1) has no nonconstant factor depending only on \(r\) over \(\mathbf Q\).

Indeed, viewed as a polynomial in \(r\),
\[
F
=
r_2^2-2r_1^2
+
(\ell_2^2-2\ell_1^2).
\]
A nonconstant \(r\)-polynomial dividing \(F\) for every \(\ell\) would have to divide the \(r\)-independent coefficient
\[
\ell_2^2-2\ell_1^2
\]
in \(\mathbf Q[\ell_1,\ell_2,r_1,r_2]\), which is impossible.

The same argument excludes a universal left factor.

Thus the rich modular factors in (2)--(4) are not reductions of characteristic-zero one-port factors of \(F\).

They appear because the fixed irreducible quadratic
\[
Y^2-2X^2
\]
splits modulo infinitely many primes.

So a symbolic factor audit over \(\mathbf Q\) cannot, by itself, remove the universal/modular-factor possibility at all good primes. One must also control factorization after reduction.

---

## 3. Literal integer point sets: modular line, no exact line

For \(1\le x<q\), put
\[
y_x=[a_qx]_q\in\{0,1,\ldots,q-1\}
\]
and take
\[
R_K=\{(x,y_x):x\in X\},
\qquad
L_K=R_K,
\tag{7}
\]
for any \(K\)-element set \(X\subset\{1,\ldots,q-1\}\).

Every point satisfies the modular line equation
\[
y_x-a_qx\equiv0\pmod q
\tag{8}
\]
and the modular conic equation
\[
y_x^2-2x^2\equiv0\pmod q.
\tag{9}
\]

But for every nonzero \(x\),
\[
\boxed{
y_x^2-2x^2\ne0
}
\tag{10}
\]
over the integers, since otherwise \(y_x/x\) would be a rational square root of \(2\).

Likewise write
\[
y_x-a_qx=-k_xq.
\tag{11}
\]
Because \(a_q\ge q/2\), for a fixed integer \(k\) the interval
\[
k\le a_qx/q<k+1
\]
contains at most
\[
\left\lceil q/a_q\right\rceil\le2
\]
integer values of \(x\).

Hence every exact affine lift
\[
y-a_qx=-kq
\tag{12}
\]
contains at most two points of the full sawtooth set.

So even a line containing all \(K\) points modulo \(q\) need not give a rich exact line, and the obvious characteristic-zero conic contains none of the nonzero points.

The missing datum is not degree. It is **coefficient height / cross-prime coherence**.

---

## 4. Why the height obstruction is unavoidable at the current scale

The modular factor (4) has the natural integer lift
\[
G_q(X,Y)=Y-a_qX.
\]
Its coefficient height is
\[
H(G_q)\asymp q.
\tag{13}
\]

On a physical box of coordinate size \(M\),
\[
|G_q(X,Y)|\ll qM.
\tag{14}
\]
Knowing
\[
q\mid G_q(X,Y)
\]
therefore gives no exactification at all.

For a general degree-\(D\) factor with coefficient height \(H\),
\[
|G(\mathbf x)|
\ll_D
H M^D.
\tag{15}
\]

A one-prime congruence can force \(G(\mathbf x)=0\) only when the modulus is larger than the evaluation height, or when some additional arithmetic restriction makes the possible quotient short.

At the current critical scales, neither is automatic.

---

## 5. Two-sided richness does not repair the problem

The example is already two-sided:
\[
L_K\subset\Lambda_q,
\qquad
R_K\subset\Gamma_q,
\]
and for every left point the same right component divides the specialization.

Thus the strengthening
\[
\text{rich shared right component}
\Longrightarrow
\text{rich left modular curve + rich right modular curve}
\]
is correct but still purely finite-field.

The two modular curves may both have prime-dependent coefficients of height \(\asymp q\). Their simultaneous richness does not create a characteristic-zero equation.

Equally, taking \(K\) independent center states makes the full
\[
(C\times L)\text{-to-}R
\]
critical incidence maximally dense without changing this conclusion.

---

## 6. Correct replacement statements

A legal exactification step needs at least one of the following.

### A. Fixed low-height factor across primes

There is one primitive
\[
G\in\mathbf Z[X,Y]
\]
of bounded degree and controlled height, independent of \(q\), such that the modular rich component is the reduction of \(G=0\) on a power-dense set of primes.

Then for one physical point, if the product of those primes exceeds
\[
C_D H(G)M^D,
\]
the congruences force
\[
G(\mathbf x)=0.
\]

### B. Subpower factor menu with controlled lifts

Before reading the completed target, the possible modular factors belong to an
\[
M^{o(1)}
\]
menu of integer polynomials of bounded degree and controlled height.

One may then pigeonhole/pay the menu and apply product forcing to the selected lift.

### C. Cross-prime factor compatibility

The factor may vary with \(q\), but there is an exact low-height invariant of the factor — for example a resultant, slope ratio, or coefficient cross-ratio — which is the same on many primes and determines one characteristic-zero factor up to bounded ambiguity.

### D. Stay modular and pay the carrier directly

Instead of exactifying, prove the required weighted boundary-square estimate directly on the modular line/curve family, retaining the original row weights and outer records.

This avoids an invalid modular-to-integer promotion.

---

## 7. Verifier verdict

**SURVIVES**

- the boundary-square \(L^2\to L^1\) conversion;
- the weighted Bézout/KST component dichotomy;
- the conclusion that dangerous critical mass forces a rich modular one-port component;
- the two-sided modular strengthening of the fixed-outer branch.

**FALSE SHORTCUT**

\[
\boxed{
\text{one good prime + rich bounded-degree modular curves on both ports}
\Longrightarrow
\text{a characteristic-zero bounded-degree carrier}.
}
\]

**ADDITIONAL SCOPE CORRECTION**

A factorization audit of the fixed polynomial over \(\mathbf Q\) does not rule out prime-dependent one-port factors after reduction. The fixed quadratic example \(Y^2-2X^2\) splits for infinitely many primes while remaining irreducible over \(\mathbf Q\).

**LIVE P0**

Prove cross-prime/low-height factor coherence, a subpower prefix-visible factor menu, or a direct weighted modular-carrier bound.

No scalar-eighth closure is claimed.


---

## 8. Exact finite regression

`experiments/adversarial_verifier_two_sided_modular_factor.py` replays the concrete fixture
[
q=41,qquad a=24,qquad K=16.
]
It verifies:

- (a^2equiv2pmod{41});
- all (16) integer points satisfy the modular line and conic;
- every integer value (y^2-2x^2) is nonzero;
- the largest exact same-slope lift (y-24x=-41k) contains only (2) points;
- all (16^2) left/right pairs satisfy the fixed polynomial incidence modulo (41).

Local exact replay: PASS.
