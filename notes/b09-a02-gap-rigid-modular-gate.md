# B09/A02 gap-rigid modular audit — exact identities, no illegal exactification

**Branch:** \`research/b09-a02-root-injective-weighted-gate-20261204\`  
**Status:** PROVED gap-rigid modular fibre theorems plus unconditional physical gap-spread cuts. Every use of the B09 principal selector is explicitly modulo the chosen good prime.

The literal antisymmetric B09 rational identity
\[
\varphi(c,d)=d(c)\theta(c,d),
\qquad
\varphi(d,c)=-\varphi(c,d)
\tag{1}
\]
holds before reduction.  The one-character principal ladder selector, however, is
\[
\boxed{
\varphi(a,b)\varphi(a',b')
\equiv
\varphi(a,a')\varphi(b,b')
\pmod p,
}
\tag{2}
\]
not an integer equality.

This note keeps that distinction throughout.

---

## 1. Exact fixed-gap kernel identity

For a physical chord \(c=(x,y)\), write
\[
j=x-y,\qquad s=x+y.
\]
Then
\[
Q_\kappa(x,y)
=
\frac{j^2+3s^2+4\kappa}{4},
\qquad
d(c)
=
\frac{j(j^2+3s^2+4\kappa)}4.
\tag{3}
\]

If two chord states have the same nonzero ordinary gap \(j\),
\[
c_s=(j,s),\qquad c_t=(j,t),
\]
direct substitution into the literal switched B09 factor gives the exact rational identity
\[
\boxed{
\varphi(c_s,c_t)
=
\frac{F_j(s)-F_j(t)}8,
}
\tag{4}
\]
where
\[
\boxed{
F_j(S)
=
S^3+3jS^2+(3j^2+4\kappa)S.
}
\tag{5}
\]

This identity is characteristic-zero algebra. It may then be reduced modulo any good prime.

---

## 2. Common-gap principal factorization is a finite-field statement

Suppose
\[
a=(j,s_0),\quad
b=(j,s_1),\quad
a'=(j,s_2),\quad
b'=(j,s_3).
\]
Using (4), the numerator of the principal minor factors exactly:
\[
\boxed{
64\,\mathrm{Minor}
=
\bigl(F_j(s_0)-F_j(s_3)\bigr)
\bigl(F_j(s_2)-F_j(s_1)\bigr).
}
\tag{6}
\]

Therefore the modular principal condition (2) implies
\[
\boxed{
F_j(s_3)\equiv F_j(s_0)\pmod p
\quad\text{or}\quad
F_j(s_2)\equiv F_j(s_1)\pmod p.
}
\tag{7}
\]

No claim of exact integer equality is made.

On a globally \(p\)-root-injective physical carrier, fixing the exact gap \(j\) and one residue sum fixes at most one actual chord.  Each cubic congruence in (7) has at most three residue sums, so one side of the second transition has \(O_P(1)\) physical choices.  The exact same-transition condition
\[
d(b')-d(a')=D\ne0
\]
then fixes the exact score of the other chord, and the binary cubic-difference divisor theorem gives only \(M^{o(1)}\) completions.

Hence on the **same-carrier root-injective branch**
\[
\boxed{
\text{all four exact ordinary gaps equal}
\Longrightarrow
M^{o(1)}
\text{ modular-principal partners}.
}
\tag{8}
\]

At a prime with large residue multiplicity this lifting statement must carry the corresponding \(\rho_p\)-cost; (8) is not used unconditionally.

---

## 3. Vertically gap-matched modular conic

Fix a first transition
\[
a=(j,s),\qquad b=(k,t),
\]
and consider second transitions preserving the two exact gaps:
\[
a'=(j,u),\qquad b'=(k,v).
\tag{9}
\]

Because the transition increment \(D\) is exact,
\[
d(b')-d(a')=d(b)-d(a)
\]
gives the exact conic
\[
\boxed{
E_{j,k;s,t}(u,v)
=
j(u^2-s^2)-k(v^2-t^2)=0.
}
\tag{10}
\]

If
\[
js^2-kt^2\not\equiv0\pmod p,
\]
its reduction is an irreducible affine conic over \(\overline{\mathbf F}_p\).

After substituting (9) into the B09 principal condition and clearing only live denominators, we obtain a bounded-degree polynomial
\[
\Phi_{\kappa,p}(u,v)=0
\tag{11}
\]
over \(\mathbf F_p\).

For a fixed first transition, either:

- the conic \(E=0\) is not a component of \(\Phi=0\), in which case Bézout gives \(O_P(1)\) residue partners;
- or the first-transition residues lie on a bounded-degree **modular exceptional parameter locus**.

The second alternative is only modular. One prime does not promote it to a characteristic-zero carrier.

---

## 4. Properness of the modular exceptional locus

The common-component condition is not a universal identity for any fixed cubic.

The exact witness parameter choices
\[
(1,1,2,1;7,5),\quad
(1,1,2,2;5,4),\quad
(1,3,2,1;5,3)
\]
lie on their corresponding exact conics.

Evaluating the cleared principal numerator gives the integer polynomials
\[
\begin{aligned}
P_1(\kappa)
={}&
-6400\kappa^4
-632704\kappa^3
-18632640\kappa^2\\
&-185498728\kappa
-354262867,
\end{aligned}
\tag{12}
\]
\[
P_2(\kappa)=-2(\kappa+13)(\kappa+19),
\tag{13}
\]
\[
P_3(\kappa)
=
-(4\kappa+49)
(192\kappa^3+12400\kappa^2+252324\kappa+1661009),
\tag{14}
\]
with
\[
\gcd_{\mathbf Q[\kappa]}(P_1,P_2,P_3)=1.
\tag{15}
\]

Thus for every fixed integral \(\kappa\), outside a finite coefficient-prime set, the exceptional condition is a proper algebraic subset modulo \(p\).

This certifies generic finite-field Bézout; it does **not** exactify the exceptional subset.

---

## 5. Full Mellin ratio has bounded modular fibres on the gap-matched generic branch

Define on the conic
\[
\mathcal R_{a,b}(u,v)
=
\frac{
\varphi((j,u),(k,v))
}{
\varphi((j,s),(j,u))
\varphi((k,t),(k,v))
}.
\tag{16}
\]

The principal selector is one value of \(\mathcal R\).  More generally, constancy of
\[
\mathcal R|_{E=0}
\]
is another bounded-degree modular exceptional condition.

Exact witness comparisons show it is not universal for any fixed \(\kappa\).  The corresponding difference numerators may be chosen as
\[
Q_1(\kappa)
=
5(4\kappa+217)
(160\kappa^3+13568\kappa^2+303466\kappa+1928013),
\tag{17}
\]
\[
Q_2(\kappa)=2(\kappa+25),
\tag{18}
\]
\[
Q_3(\kappa)
=
3(4\kappa+121)
(96\kappa^3+4720\kappa^2+63602\kappa+237307),
\tag{19}
\]
with
\[
\gcd_{\mathbf Q[\kappa]}(Q_1,Q_2,Q_3)=1.
\tag{20}
\]

Hence on the generic modular branch
\[
\boxed{
\sup_{\rho\in\mathbf F_p^\times}
\#\{(u,v)\in E(\mathbf F_p):
\mathcal R_{a,b}(u,v)=\rho\}
=
O_P(1).
}
\tag{21}
\]

If the same physical carrier is root-injective at \(p\), this lifts to \(O_P(1)\) physical partners per Mellin value.

For arbitrary Hilbert-valued physical coefficients \(w(e')\), multiplicative Parseval then gives
\[
\frac1{p-1}\sum_\chi
\left\|
\sum_{e'}w(e')\chi(\mathcal R(e'))
\right\|^2
\ll_P
\sum_{e'}\|w(e')\|^2
\tag{22}
\]
on this root-injective generic gap-matched branch.

Original reciprocal row weights remain inside \(w(e')\) exactly once.

---

## 6. Unconditional physical one-sided fixed-gap cut

The following statement does **not** use a B09 prime.

Fix one exact first transition
\[
a\to b,\qquad d(b)-d(a)=D\ne0.
\]
If a second exact transition preserves the left ordinary gap
\[
j(a')=j(a),
\tag{23}
\]
then there are at most \(n\) physical choices for \(a'\): a fixed oriented gap has at most one chord for each first root.

Each \(a'\) fixes the exact score
\[
d(b')=d(a')+D.
\]
The nonzero binary cubic-difference divisor theorem gives \(M^{o(1)}\) possible \(b'\).

Therefore
\[
\boxed{
j(a')=j(a)
\Longrightarrow
O(M^{o(1)}n)
\text{ exact physical second transitions}.
}
\tag{24}
\]
Likewise
\[
\boxed{
j(b')=j(b)
\Longrightarrow
O(M^{o(1)}n).
}
\tag{25}
\]

Thus any super-one-power physical family must move **both** vertical ordinary gaps.

This cut is independent of the modular principal selector and survives the corrected main audit unchanged.

---

## 7. Unconditional projective gap-direction spread

For any exact second transition with gaps
\[
j'=j(a'),\qquad k'=j(b'),
\]
we have
\[
j'\mid d(a'),
\qquad
k'\mid d(b').
\]
Therefore
\[
\boxed{
\gcd(j',k')\mid D.
}
\tag{26}
\]

Write
\[
j'=cr,\qquad k'=cs,
\qquad
\gcd(r,s)=1.
\tag{27}
\]
Then \(c\mid D\), so only \(M^{o(1)}\) scales \(c\) occur for one fixed primitive direction \([r:s]\).

For one fixed exact gap pair \((j',k')\):

- there are at most \(n\) physical \(a'\);
- each fixes the exact score of \(b'\);
- with \(k'\) fixed, the sum coordinate of \(b'\) satisfies a quadratic equation and has \(O(1)\) choices.

Hence
\[
\boxed{
\text{one fixed primitive gap direction}
\Longrightarrow
O(M^{o(1)}n)
\text{ exact fixed-}D\text{ transitions}.
}
\tag{28}
\]

So any super-one-power family is automatically broad in primitive projective gap direction.

Again, this is characteristic-zero arithmetic on the actual chords and is unaffected by the modular correction.

---

## 8. Correct surviving inverse

After the main correction, the gap-rigid information should be used as follows.

On a root-injective B09 carrier:

- the fixed-gap and vertically gap-matched modular branches have bounded B09/Mellin fibres;
- the generic weighted principal graph may use the \(O(n)\) codegree;
- the remaining modular dimension-two escape must be two-sided gap-moving unless it is already one-power thin.

Without root-injective placement:

- the exact one-sided fixed-gap cut (24)--(25) still holds;
- the primitive-direction spread (28) still holds;
- the B09 correspondence remains modular and must retain the explicit residue-multiplicity cost.

Therefore the live same-carrier bridge is now especially sharp:

> rerun or transport the A2 parallel-ladder carrier to a good B09 prime with \(\rho_p=M^{o(1)}\), while retaining the original reciprocal row weights. Then combine the corrected weighted KST theorem with the modular gap-rigid fibre bounds above.

No denominator is frozen, no scalar variable is replaced, and no one-prime congruence is promoted to an integer equality.

**Main scalar theorem remains OPEN.**
