# B09/A02 parallel-ladder principal minor — gap-rigid fibres and the centered Mellin interface

**Branch:** \`research/b09-a02-gap-matched-principal-minor-20261204\`  
**Status:** PROVED two gap-rigid subbranches and a bounded-fibre Mellin interface. The unrestricted one-power theorem remains OPEN on the genuinely gap-moving branch.

This note continues the exact antisymmetric renormalization of the literal B09 quotient phase
\[
\varphi(c,d)=d(c)\theta(c,d),
\qquad
\varphi(d,c)=-\varphi(c,d).
\]
On a parallel ladder
\[
d(b)-d(a)=d(b')-d(a')=D\ne0,
\]
the principal holonomy condition is exactly
\[
\boxed{
\varphi(a,b)\varphi(a',b')
-
\varphi(a,a')\varphi(b,b')
=0.
}
\tag{1}
\]

The current global target is to show that, for one fixed clean first transition
\(a\to b\), only
\[
O(M^{o(1)}n)
\]
root-private second transitions satisfy (1), unless a paid exceptional carrier occurs.

This checkpoint proves a strict subbranch theorem:

1. if all four chord states have one common ordinary gap, the principal branch has only \(M^{o(1)}\) physical partners;
2. if the second transition preserves the two first-transition gaps vertically,
   \[
   j(a')=j(a),\qquad j(b')=j(b),
   \]
   then outside one fixed bounded-degree exceptional first-transition carrier there are only \(O_P(1)\) residue partners;
3. on that same vertically gap-matched branch, the full holonomy ratio is generically nonconstant on the same-level conic, so **every Mellin value**, not only the principal value, has \(O_P(1)\) fibre. Consequently the nonprincipal character square-function keeps the original physical weights with no copy loss.

Therefore any polynomial principal population outside a bounded-degree carrier must make at least one ordinary-gap coordinate genuinely move. That is exactly the branch on which the new eight-gap outside-mask private-prime structure can act.

Throughout
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
Q_\kappa(x,y)=x^2+xy+y^2+\kappa,
\]
and all finite-field statements are on the usual clean chart, in odd characteristic outside the fixed coefficient/denominator prime set.

---

## 1. Gap-sum coordinates

For a physical chord
\[
c=(x,y)
\]
write
\[
j=x-y,\qquad s=x+y.
\]
Then
\[
Q_\kappa(x,y)
=
\frac{j^2+3s^2+4\kappa}{4}
\tag{2}
\]
and its exact cubic score is
\[
\boxed{
d(c)
=
P_\kappa(x)-P_\kappa(y)
=
\frac{j(j^2+3s^2+4\kappa)}4.
}
\tag{3}
\]

For two chords \(c=(j,s)\), \(e=(k,t)\), the antisymmetric B09 kernel is the literal rational function
\[
\varphi(c,e)
=
\frac{jQ_\kappa(e)-kQ_\kappa(c)}
{\mu(c,e)},
\tag{4}
\]
where \(\mu(c,e)\) is the symmetric switched B09 factor from the integrated antisymmetric-kernel checkpoint.

No denominator is frozen and no scalar variable is replaced below.

---

## 2. Exact fixed-gap normal form

Assume two chords have the same nonzero ordinary gap:
\[
c_s=(j,s),\qquad c_t=(j,t).
\]

Direct substitution into the literal switched phase gives
\[
\mu(c_s,c_t)
=
-\frac{
6j(s+t)
}{
4\kappa+3j^2+3j(s+t)+s^2+st+t^2
}
\tag{5}
\]
on the clean chart.

The antisymmetric kernel therefore simplifies to
\[
\boxed{
\varphi(c_s,c_t)
=
\frac{s-t}{8}
\left(
s^2+st+t^2
+3j(s+t)
+3j^2+4\kappa
\right).
}
\tag{6}
\]

Define the one-variable cubic potential
\[
\boxed{
F_j(S)
=
S^3+3jS^2+(3j^2+4\kappa)S.
}
\tag{7}
\]
Then
\[
\boxed{
\varphi(c_s,c_t)
=
\frac{F_j(s)-F_j(t)}8.
}
\tag{8}
\]

Thus, on one fixed ordinary-gap fibre, the genuinely nonlinear B09 kernel becomes an exact difference kernel. This is a special degeneration of the full \(\varphi=N/\mu\); it is not asserted off the fixed-gap fibre.

---

## 3. Principal minor factorization on one common gap

Suppose
\[
a=(j,s_0),\quad
b=(j,s_1),\quad
a'=(j,s_2),\quad
b'=(j,s_3)
\]
all have the same nonzero ordinary gap \(j\).

Using (8), the principal minor (1), multiplied by \(64\), is
\[
\begin{aligned}
&[F_j(s_0)-F_j(s_1)]
 [F_j(s_2)-F_j(s_3)]\\
&\qquad-
 [F_j(s_0)-F_j(s_2)]
 [F_j(s_1)-F_j(s_3)].
\end{aligned}
\]
For arbitrary scalars \(A,B,C,D\),
\[
(A-B)(C-D)-(A-C)(B-D)
=
(A-D)(C-B).
\]
Hence
\[
\boxed{
64\,\mathrm{Minor}
=
\bigl(F_j(s_0)-F_j(s_3)\bigr)
\bigl(F_j(s_2)-F_j(s_1)\bigr).
}
\tag{9}
\]

Therefore every principal cell on this branch satisfies
\[
\boxed{
F_j(s_3)=F_j(s_0)
\quad\text{or}\quad
F_j(s_2)=F_j(s_1).
}
\tag{10}
\]

This factorization is exact and uses the literal B09 phase.

---

## 4. Physical count on the common-gap branch

Fix the clean first transition \(a\to b\).

Equation (10) is a cubic equation in \(s_3\), or a cubic equation in \(s_2\). Hence over the algebraic closure there are at most three residue values on either side.

On the root-injective physical core, a fixed residue sum together with the fixed nonzero gap \(j\) determines the two ordered chord roots:
\[
x=\frac{s+j}{2},
\qquad
y=\frac{s-j}{2}.
\]
Thus one side of the candidate second transition has only \(O_P(1)\) physical possibilities.

The same-transition condition
\[
d(b')-d(a')=D
\tag{11}
\]
then fixes the exact nonzero cubic score of the remaining chord. The standard binary cubic-difference divisor theorem gives only
\[
M^{o(1)}
\]
physical realizations of that score.

Consequently
\[
\boxed{
\text{one common ordinary gap on all four chord states}
\Longrightarrow
M^{o(1)}
\text{ principal physical partners}.
}
\tag{12}
\]

So a polynomial principal population cannot be supported on the completely gap-locked subbranch.

---

## 5. Vertically gap-matched second transitions

Now allow two different first-transition gaps:
\[
a=(j,s),\qquad
b=(k,t),
\qquad
j,k\ne0.
\]
Consider second transitions preserving the two gaps in their vertical positions:
\[
a'=(j,u),\qquad
b'=(k,v).
\tag{13}
\]

The equality of transition levels
\[
d(b)-d(a)=d(b')-d(a')
\tag{14}
\]
uses (3) and cancels all constant and \(\kappa\)-terms. It becomes
\[
\boxed{
E_{j,k;s,t}(u,v)
:=
j(u^2-s^2)-k(v^2-t^2)
=
0.
}
\tag{15}
\]

Equivalently,
\[
ju^2-kv^2
=
js^2-kt^2.
\tag{16}
\]

If
\[
\boxed{
js^2-kt^2\ne0,
}
\tag{17}
\]
then (15) is an irreducible affine conic over the algebraic closure.

---

## 6. The principal equation is a second bounded-degree curve

Let
\[
\Phi_\kappa(j,k,s,t;u,v)
\]
be the numerator obtained after substituting (13) into
\[
\varphi(a,b)\varphi(a',b')
-
\varphi(a,a')\varphi(b,b')
\tag{18}
\]
and clearing/cancelling the fixed B09 denominators.

Because the literal \(\varphi\) is a fixed bounded-degree rational function,
\[
\boxed{
\Phi_\kappa
\in
\mathbf Z[\kappa,j,k,s,t,u,v]
}
\tag{19}
\]
has bounded degree.

For fixed \((\kappa,j,k,s,t)\), a positive-dimensional family of vertically gap-matched principal partners can occur only if the irreducible conic (15) divides
\[
\Phi_\kappa(j,k,s,t;\,\cdot\,,\,\cdot\,).
\tag{20}
\]

Divisibility by the fixed quadratic (15) is itself a bounded-degree algebraic condition on the first-transition parameters. Reduce \(\Phi_\kappa\) modulo \(E_{j,k;s,t}\); every coefficient of the remainder must vanish.

Hence there is a finite bounded-degree coefficient family
\[
\Xi_{\kappa,\nu}(j,k,s,t)
\]
such that
\[
E_{j,k;s,t}\mid\Phi_\kappa
\quad\Longrightarrow\quad
\Xi_{\kappa,\nu}(j,k,s,t)=0
\ \text{for every }\nu.
\tag{21}
\]

---

## 7. The common-component exceptional carrier is proper for every fixed \(\kappa\)

The following exact points lie on their corresponding conics (15):
\[
\begin{array}{c|cccc|cc}
&j&s&k&t&u&v\\ \hline
W_1&1&1&2&1&7&5\\
W_2&1&1&2&2&5&4\\
W_3&1&3&2&1&5&3.
\end{array}
\tag{22}
\]

Evaluating the denominator-cleared principal numerator at these points gives
\[
\boxed{
\begin{aligned}
P_1(\kappa)
={}&
-6400\kappa^4
-632704\kappa^3
-18632640\kappa^2\\
&-185498728\kappa
-354262867,
\end{aligned}
}
\tag{23}
\]
\[
\boxed{
P_2(\kappa)
=
-2(\kappa+13)(\kappa+19),
}
\tag{24}
\]
and
\[
\boxed{
P_3(\kappa)
=
-(4\kappa+49)
(192\kappa^3+12400\kappa^2+252324\kappa+1661009).
}
\tag{25}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[\kappa]}(P_1,P_2,P_3)=1.
}
\tag{26}
\]

The corresponding first-transition levels are
\[
D_1=\frac{2\kappa+5}{2},
\qquad
D_2=\kappa+7,
\qquad
D_3=\frac{2\kappa-7}{2},
\tag{27}
\]
and
\[
\boxed{
\gcd_{\mathbf Q[\kappa]}
(P_1D_1,\ P_2D_2,\ P_3D_3)=1.
}
\tag{28}
\]

Thus for every fixed rational/integral \(\kappa\), the common-component condition is not an identity even after restricting to \(D\ne0\).

After adjoining the finitely many standard B09 denominator/zero-phase degeneracy conditions and (17), we obtain one fixed bounded-degree exceptional first-transition carrier
\[
\boxed{
\mathcal X_\kappa(j,k,s,t)=0
}
\tag{29}
\]
which is proper for every fixed cubic.

---

## 8. Bézout count off the exceptional carrier

Fix a clean first transition \(a\to b\) with
\[
D\ne0,
\qquad
\mathcal X_\kappa(j,k,s,t)\ne0.
\tag{30}
\]

Then the same-level conic
\[
E_{j,k;s,t}(u,v)=0
\]
and the principal curve
\[
\Phi_\kappa(j,k,s,t;u,v)=0
\]
have no common irreducible component. Bézout gives
\[
\boxed{
\#\{(u,v)\in\overline{\mathbf F}_p^2:
E=0,\ \Phi=0\}
=
O_P(1).
}
\tag{31}
\]

On the root-injective physical core, fixed \((j,u)\) determines \(a'\), and fixed \((k,v)\) determines \(b'\). Thus
\[
\boxed{
j(a')=j(a),\quad
j(b')=j(b),\quad
\mathcal X_\kappa(a,b)\ne0
\Longrightarrow
O_P(1)
\text{ physical principal partners}.
}
\tag{32}
\]

This is stronger than the desired \(O(M^{o(1)}n)\) bound on this subbranch.

---

## 9. Stronger statement: every Mellin fibre is bounded on the gap-matched conic

For a fixed first transition \(a=(j,s)\to b=(k,t)\), define on the gap-matched conic
\[
\boxed{
\mathcal R_{a,b}(u,v)
=
\frac{
\varphi((j,u),(k,v))
}{
\varphi((j,s),(j,u))
\varphi((k,t),(k,v))
}.
}
\tag{33}
\]

The principal condition (1) is just one value of this ratio:
\[
\mathcal R_{a,b}(u,v)
=
\frac1{\varphi(a,b)}.
\tag{34}
\]

A better statement is available.  Constancy of the rational function
\[
\mathcal R_{a,b}\big|_{E=0}
\]
is again a bounded-degree algebraic condition on the first-transition parameters.  Indeed, after clearing denominators, constancy means that the tangent derivative
\[
k v\,\partial_u\mathcal R
+
j u\,\partial_v\mathcal R
\tag{35}
\]
vanishes identically on the conic
\[
j(u^2-s^2)-k(v^2-t^2)=0,
\]
so the denominator-cleared tangent numerator is divisible by \(E\).  This is a finite coefficient condition in \((j,k,s,t)\).

It is proper for every fixed \(\kappa\).  Use the same three first-transition parameter choices as in (22), but compare the two conic points
\[
(7,5),(7,-5),
\qquad
(5,4),(5,-4),
\qquad
(5,3),(5,-3).
\tag{36}
\]

The numerator of the corresponding ratio difference is, respectively,
\[
\boxed{
Q_1(\kappa)
=
5(4\kappa+217)
(160\kappa^3+13568\kappa^2+303466\kappa+1928013),
}
\tag{37}
\]
\[
\boxed{
Q_2(\kappa)=2(\kappa+25),
}
\tag{38}
\]
and
\[
\boxed{
Q_3(\kappa)
=
3(4\kappa+121)
(96\kappa^3+4720\kappa^2+63602\kappa+237307).
}
\tag{39}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[\kappa]}(Q_1,Q_2,Q_3)=1,
}
\tag{40}
\]
and, with the same \(D_i\) from (27),
\[
\boxed{
\gcd_{\mathbf Q[\kappa]}
(Q_1D_1,\ Q_2D_2,\ Q_3D_3)=1.
}
\tag{41}
\]

Therefore, after enlarging the exceptional carrier once more,
\[
\boxed{
\mathcal Y_\kappa(j,k,s,t)=0,
}
\tag{42}
\]
the ratio \(\mathcal R_{a,b}\) is nonconstant on the same-level conic for every clean nonzero-\(D\) first transition outside \(\mathcal Y_\kappa\).

A nonconstant bounded-degree rational function on an irreducible conic has uniformly bounded fibres. Hence
\[
\boxed{
\sup_{\rho\in\overline{\mathbf F}_p^\times}
\#\{(u,v):E=0,\ \mathcal R_{a,b}(u,v)=\rho\}
=
O_P(1)
}
\tag{43}
\]
outside the exceptional carrier and standard pole charts.

This strengthens (32): the entire multiplicative phase map has bounded fibre, not only its principal value.

---

## 10. Exact centered Mellin square-function on the original weights

Let
\[
\mathcal T^{\rm gm}_D(a,b)
\]
be the physical vertically gap-matched partner set for one fixed clean first transition, and keep **any** original physical coefficient \(w(e')\).  It may already contain reciprocal row factors, exact lifts, A02 codes, endpoint provenance, and Hilbert-valued decorations.

For a multiplicative character \(\chi\), define
\[
S_\chi(a,b)
=
\sum_{e'\in\mathcal T^{\rm gm}_D(a,b)}
w(e')\,
\chi\!\left(\mathcal R_{a,b}(e')\right).
\tag{44}
\]

Multiplicative Parseval gives the exact identity
\[
\boxed{
\frac1{p-1}\sum_\chi |S_\chi(a,b)|^2
=
\sum_{\rho\in\mathbf F_p^\times}
\left|
\sum_{\substack{e'\in\mathcal T^{\rm gm}_D(a,b)\\
\mathcal R_{a,b}(e')=\rho}}
w(e')
\right|^2.
}
\tag{45}
\]

By the bounded-fibre theorem (43),
\[
\boxed{
\frac1{p-1}\sum_\chi |S_\chi(a,b)|^2
\ll_P
\sum_{e'\in\mathcal T^{\rm gm}_D(a,b)}
|w(e')|^2.
}
\tag{46}
\]

For Hilbert-valued \(w(e')\), the same statement holds with squared Hilbert norms.

No row population is replaced. No coefficient is copied. The moving B09 denominators remain inside the literal ratio.

The principal-value projector is
\[
1_{\{\mathcal R=\rho_0\}}
=
\frac1{p-1}
\sum_\chi
\chi(\mathcal R/\rho_0),
\tag{47}
\]
so its principal character contributes only the uniform term
\[
\frac1{p-1}\sum_{e'}w(e').
\tag{48}
\]
At the historical scale \(p=n^{2+o(1)}\), this uniform piece is already one full first-prime power below the raw partner mass.  The genuinely live part is therefore the nonprincipal centered character square-function, and (46) pays it completely on the gap-matched subbranch.

This is the correct interface with the newer centered A02/hard-level covariance: principal scalar and principal Mellin modes are separated explicitly before any signed contraction.

---

## 11. What remains

The one-power target is
\[
\#\{\text{principal second transitions for fixed }a\to b\}
\stackrel{?}{\ll}
M^{o(1)}n.
\tag{49}
\]

This checkpoint removes:

- the completely common-gap branch;
- the vertically gap-matched branch outside \(\mathcal Y_\kappa=0\);
- and, on that branch, every nonprincipal Mellin fibre as a possible square-function obstruction.

Therefore any unpayable polynomial family must satisfy
\[
\boxed{
j(a')\ne j(a)
\quad\text{or}\quad
j(b')\ne j(b)
}
\tag{50}
\]
for a polynomial fraction of its mass, unless the first transition lies on the bounded-degree carrier \(\mathcal Y_\kappa=0\).

This is exactly the regime in which the parallel-ladder eight-gap theorem is nontrivial. For a nonresonant displacement \(\Delta\), the eight physical ordinary gaps have pairwise disjoint prime support outside the fixed mask
\[
\mathfrak M_\Delta.
\]

The highest-value successor is:

> retain \(\Delta\) as a genuine state coordinate and combine the **gap-moving** ratio map \(\mathcal R_{a,b}\) with the outside-\(\mathfrak M_\Delta\) private-prime valuation pattern.  Prove a bounded weighted fibre, or show that a supercritical fibre forces one of the bounded-degree gap-rigid carriers above or an already-paid characteristic-zero divisor carrier.

This route keeps:

- the literal B09 quotient;
- moving denominators;
- exact scalar levels;
- original physical roots;
- and original reciprocal row weights.

No numerator/denominator operator savings are multiplied, and no A02 scalar gauge is counted as a new cancellation axis.

**Main scalar theorem remains OPEN.**


---

## 12. One-sided fixed-gap cut already gives the full one-power count

There is a simpler physical count which should be imposed before any finer
principal-minor algebra.

Fix the clean first transition
\[
a\to b,\qquad d(b)-d(a)=D\ne0.
\]

Suppose a candidate second transition
\[
a'\to b',\qquad d(b')-d(a')=D
\]
preserves only the left ordinary gap:
\[
\boxed{j(a')=j(a)=j.}
\tag{51}
\]

A physical chord of fixed oriented ordinary gap \(j\) has the form
\[
(x,x-j)
\]
with both roots in the original set \(A\).  Hence there are at most
\[
\boxed{n}
\tag{52}
\]
such physical chords \(a'\), with no modular or algebraic argument.

Once \(a'\) is fixed, the exact score of \(b'\) is fixed:
\[
\boxed{
d(b')=d(a')+D.
}
\tag{53}
\]

On the clean one-sign tail this score is nonzero.  If it were zero, the
injectivity of \(P_\kappa\) on the retained tail would force the two roots of
\(b'\) to coincide, which is outside the live chord core.

Therefore the binary cubic-difference divisor theorem gives
\[
M^{o(1)}
\]
physical choices for \(b'\) at the exact score (53).  Summing over the at most
\(n\) choices in (52),
\[
\boxed{
j(a')=j(a)
\Longrightarrow
\#\{a'\to b':d(b')-d(a')=D\}
\ll
M^{o(1)}n.
}
\tag{54}
\]

The same argument with the two sides reversed gives
\[
\boxed{
j(b')=j(b)
\Longrightarrow
\#\{a'\to b':d(b')-d(a')=D\}
\ll
M^{o(1)}n.
}
\tag{55}
\]

These bounds do **not** use the principal B09 equation at all.  They are
pure physical same-level counts and preserve every original row weight by
restriction.

Consequently the genuinely unclosed fixed-first-transition principal family
may be reduced, at the target one-power scale, to
\[
\boxed{
j(a')\ne j(a)
\quad\textbf{and}\quad
j(b')\ne j(b).
}
\tag{56}
\]

So the live residual is not merely “at least one gap moves.”  **Both vertical
ordinary-gap coordinates must move simultaneously.**

This strengthens the successor after (50).  The gap-matched Bézout/Mellin
theorem remains useful because it gives a norm-controlled character interface,
but for the raw one-power population count the one-sided physical cut
(54)--(55) is already sufficient.

The next gap-moving theorem should therefore be formulated only on the
two-sided moving sector (56), where the eight-gap outside-mask private-prime
system is genuinely active.


---

## 13. Exact projective gap-direction spread on every fixed-\(D\) transition family

The two-sided moving sector has another exact arithmetic restriction which does
not use the B09 phase.

Let a candidate second transition have chord gaps
\[
j'=j(a'),
\qquad
k'=j(b'),
\]
and exact transition level
\[
d(b')-d(a')=D\ne0.
\tag{57}
\]

Because each chord score is divisible by its ordinary gap,
\[
j'\mid d(a'),
\qquad
k'\mid d(b'),
\]
every common divisor of \(j'\) and \(k'\) divides their score difference.
Hence
\[
\boxed{
\gcd(j',k')\mid D.
}
\tag{58}
\]

This is a characteristic-zero statement on the actual integer chords.

### Fixed ordered gap pair

Fix one nonzero ordered gap pair
\[
(j',k').
\]
There are at most \(n\) physical chords \(a'\) with gap \(j'\).

For each such \(a'\), equation (57) fixes the exact score
\[
T=d(a')+D
\]
of \(b'\).  Requiring the already-fixed gap \(k'\) gives
\[
T
=
\frac{k'(k'^2+3v^2+4\kappa)}4,
\]
where \(v\) is the sum coordinate of \(b'\).  Thus
\[
\boxed{
3k'v^2
=
4T-k'(k'^2+4\kappa).
}
\tag{59}
\]
There are at most two residue/integer values of \(v\), and \((k',v)\)
determines the ordered roots of \(b'\).

Therefore
\[
\boxed{
\#\{a'\to b':d(b')-d(a')=D,\,
(j(a'),j(b'))=(j',k')\}
\le 2n
}
\tag{60}
\]
on the clean physical core.

### Fixed primitive direction

Write
\[
j'=cr,\qquad k'=cs,
\qquad
\gcd(r,s)=1,
\tag{61}
\]
with the orientation/sign convention fixed.

Then
\[
|c|=\gcd(|j'|,|k'|),
\]
so (58) gives
\[
\boxed{c\mid D}
\tag{62}
\]
up to the fixed sign convention.

The nonzero integer \(D\) has only
\[
M^{o(1)}
\]
divisors at the current polynomial height.  Combining (60)--(62),
\[
\boxed{
\text{one fixed primitive gap direction }[r:s]
\Longrightarrow
O(M^{o(1)}n)
\text{ physical fixed-}D\text{ transitions}.
}
\tag{63}
\]

Again, the principal B09 condition only thins this family.

### Spread inverse

Let \(\mathcal P(a,b)\) be any physical principal-partner family for the fixed
first transition \(a\to b\), and let
\[
\mathrm{Dir}(\mathcal P)
=
\left\{
\left[
\frac{j(a')}{g}:
\frac{j(b')}{g}
\right]:
g=\gcd(j(a'),j(b'))
\right\}
\]
be its set of primitive ordered gap directions.

Equation (63) gives
\[
\boxed{
|\mathrm{Dir}(\mathcal P)|
\gg
\frac{|\mathcal P|}
{M^{o(1)}n}.
}
\tag{64}
\]

Thus a super-one-power principal population necessarily has polynomially
broad projective gap direction.

In particular:

- the equal-gap branch \([1:1]\) is automatically one-power;
- any fixed finite/subpower menu of rational gap directions is one-power;
- after the one-sided fixed-gap cuts (54)--(55), an unpayable family must be
  simultaneously two-sided gap-moving **and** direction-broad.

This gives a more precise input for the eight-gap private-prime theorem.
The remaining family cannot be explained by one common gap scale or one short
projective gap pencil; its exact divisor coordinates must vary across many
primitive directions while the B09 holonomy ratio remains correlated.
