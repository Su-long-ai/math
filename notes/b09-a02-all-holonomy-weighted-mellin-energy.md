# B09/A02 all-holonomy codegrees — weighted Mellin energy before positive collapse

**Branch:** \`research/b09-a02-all-holonomy-mellin-energy-20261204\`  
**Status:** PROVED uniform generic codegree for every prescribed B09 holonomy value, a bounded exceptional-value rank-one inverse, and a row-preserving weighted Mellin-energy bound. The unrestricted scalar eighth remains OPEN at the modular rank-one / centered scalar lower interface.

This checkpoint starts from the same-carrier root-injective hard dyad now proved on main.

Fix:

- one good root-scale B09 prime \(p\);
- one exact nonzero transition increment \(D\);
- one root-injective physical ladder carrier at \(p\);
- the literal antisymmetric B09 kernel
  \[
  \varphi(c,d)=d(c)\theta(c,d),
  \qquad
  \varphi(d,c)=-\varphi(c,d).
  \]

For two clean physical transitions
\[
e=(a,b),\qquad f=(a',b'),
\qquad
d(b)-d(a)=d(b')-d(a')=D,
\]
define the literal ladder holonomy
\[
\boxed{
H(e,f)
=
\frac{
\varphi(a,b)\varphi(a',b')
}{
\varphi(a,a')\varphi(b,b')
}
\in\mathbf F_p^\times.
}
\tag{1}
\]

The principal graph studied on main is the single fibre \(H=1\).

The key point here is that the two-reference finite-field argument is not special to the value \(1\).  It works uniformly for **every prescribed**
\[
\rho\in\mathbf F_p^\times.
\]

This turns the principal-graph theorem into a full multiplicative Fourier statement.

---

## 1. Holonomy-value graphs

For each
\[
\rho\in\mathbf F_p^\times
\]
let \(G_\rho\) be the simple graph on retained transition-distinct physical transitions with
\[
\boxed{
e\sim_\rho f
\iff
H(e,f)=\rho.
}
\tag{2}
\]

Antisymmetry makes \(H\) symmetric:
\[
H(f,e)=H(e,f),
\]
because both cross factors in the denominator change sign.

Thus \(G_\rho\) is an ordinary undirected graph.

All standard zero/pole charts and equal-transition diagonal terms are removed exactly as in the principal-graph checkpoint.

---

## 2. Two-reference equations for a prescribed value

Fix two distinct reference transitions
\[
e_i=(a_i,b_i),
\qquad
w_i=\varphi(a_i,b_i)\ne0,
\qquad i=1,2.
\]

A candidate transition
\[
e=(a,b)
\]
is a common neighbour in \(G_\rho\) iff, modulo \(p\),

\[
d(b)-d(a)=D
\tag{3}
\]
and
\[
\boxed{
w_i\,\varphi(a,b)
=
\rho\,
\varphi(a_i,a)\varphi(b_i,b),
\qquad i=1,2.
}
\tag{4}
\]

After clearing only the already-live denominators, (3)--(4) are three bounded-degree polynomial equations in the four physical root coordinates of \(a,b\).

Their degrees are bounded only in terms of the fixed cubic.

The universal dimension-three degeneration is excluded uniformly in \(\rho\): specialize \(a=a_i\).  Then
\[
\varphi(a_i,a_i)=0,
\]
so the \(i\)-th equation in (4) becomes a nonzero multiple of
\[
\varphi(a_i,b)
\]
on the target score curve.  Exactly the same nonconstancy argument used in the corrected principal checkpoint shows this cannot vanish identically.

Hence the common-neighbour variety has dimension at most two for every \(\rho\).

---

## 3. The dangerous rank-one relation is independent of \(\rho\)

Divide the two equations in (4).  The prescribed holonomy value cancels completely:

\[
\frac{\varphi(a_1,a)}{\varphi(a_2,a)}
\frac{\varphi(b_1,b)}{\varphi(b_2,b)}
=
\frac{w_1}{w_2}.
\tag{5}
\]

Define
\[
U(a)=\frac{\varphi(a_1,a)}{\varphi(a_2,a)},
\qquad
V(b)=\frac{\varphi(b_1,b)}{\varphi(b_2,b)}.
\]
Then every dimension-two escape, for **any** \(\rho\), lies on
\[
\boxed{
U(a)V(b)=w_1/w_2.
}
\tag{6}
\]

Thus changing the holonomy value does not create a new family of rank-one equations.

The only remaining \(\rho\)-dependence is one scalar level-set equation on the fixed surface (6).

---

## 4. Only \(O_P(1)\) holonomy values can have a two-dimensional escape for fixed references

Intersect the exact-level threefold (3) with the rank-one relation (6).  Call the resulting bounded-degree variety \(Y\).

It has \(O_P(1)\) irreducible components.

On \(Y\), consider the rational function
\[
\mathcal R(a,b)
=
\frac{
w_1\varphi(a,b)
}{
\varphi(a_1,a)\varphi(b_1,b)
}.
\tag{7}
\]

Equation (4) for \(i=1\) is simply
\[
\mathcal R(a,b)=\rho.
\tag{8}
\]

On every irreducible two-dimensional component \(Y_\nu\):

- if \(\mathcal R|_{Y_\nu}\) is nonconstant, every fixed fibre
  \[
  \mathcal R=\rho
  \]
  has dimension at most one;
- if \(\mathcal R|_{Y_\nu}\) is constant, it equals one single value
  \[
  \rho_\nu\in\mathbf F_p^\times.
  \]

There are only \(O_P(1)\) components. Therefore:

\[
\boxed{
\text{for fixed }e_1,e_2,
\text{ at most }O_P(1)
\text{ values }\rho
\text{ admit a dimension-two common-neighbour component.}
}
\tag{9}
\]

Every such exceptional value carries the same modular rank-one geometry (6).

This is stronger than treating the principal value \(1\) in isolation.

---

## 5. Root-injective physical codegree for every nonexceptional value

On the bank-first marked ladder we now have
\[
\rho_p=1
\]
for physical roots.

For every nonexceptional \(\rho\), all live common-neighbour components have dimension at most one.  The corrected finite-field projection argument therefore gives

\[
\boxed{
\max_{e_1\ne e_2}
|N_{G_\rho}(e_1)\cap N_{G_\rho}(e_2)|
\ll_P n.
}
\tag{10}
\]

The bound is uniform in \(\rho\).

No characteristic-zero exactification is used.

---

## 6. Weighted KST for a holonomy fibre

Give every retained physical transition an arbitrary nonnegative weight \(w_e\).  Keep the **original** physical weight; it may already contain reciprocal row pads and Hilbert coefficient norms.

Put
\[
W=\sum_e w_e,
\qquad
\beta=\max_e w_e,
\qquad
R_\infty=W/\beta.
\tag{11}
\]

For one nonexceptional value \(\rho\), let
\[
\mu(\rho)
=
\sum_{\substack{e\ne f\\H(e,f)=\rho}}
w_ew_f
\tag{12}
\]
be the ordered weighted pair mass.

The weighted codegree lemma gives
\[
\boxed{
\frac{\mu(\rho)}{W^2}
\ll_P
R_\infty^{-1}
+
\sqrt{\frac{n}{R_\infty}}.
}
\tag{13}
\]

This is the exact weighted analogue of the unweighted
\[
K^{3/2}n^{1/2}
\]
KST count.

No dyadic replacement of \(1/N_g\) is required.

---

## 7. Full holonomy distribution and multiplicative Plancherel

Let \(\mathcal G\) be a set of good ordered chain/transition pairs on which every cross edge is live.

Allow an arbitrary Hilbert-valued coefficient \(A_e\) on each transition and an arbitrary pair coefficient
\[
c_{e,f}
\]
satisfying
\[
|c_{e,f}|
\le
\|A_e\|\,\|A_f\|.
\tag{14}
\]

This includes the case
\[
c_{e,f}=\langle A_e,A_f\rangle
\]
which arises after keeping all nondistinguished physical data on a common Hilbert axis.

Put
\[
w_e=\|A_e\|.
\]

For each holonomy value define the signed fibre mass
\[
C(\rho)
=
\sum_{\substack{(e,f)\in\mathcal G\\H(e,f)=\rho}}
c_{e,f}.
\tag{15}
\]

For a multiplicative character \(\chi\), define the literal one-character holonomy transform
\[
\boxed{
\widehat C(\chi)
=
\sum_{\rho\in\mathbf F_p^\times}
C(\rho)\chi(\rho)
=
\sum_{(e,f)\in\mathcal G}
c_{e,f}\chi(H(e,f)).
}
\tag{16}
\]

Multiplicative Plancherel is exact:
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
|\widehat C(\chi)|^2
=
\sum_{\rho}
|C(\rho)|^2.
}
\tag{17}
\]

This performs the character operation **before** any positive collapse.

---

## 8. Generic holonomy fibres give a direct Mellin-energy saving

Suppose first that all holonomy values carrying the selected pair mass are nonexceptional.

By (14),
\[
|C(\rho)|
\le
\mu(\rho).
\]
Also
\[
\sum_\rho\mu(\rho)
\le
W^2.
\tag{18}
\]

Let
\[
\varepsilon_W
=
R_\infty^{-1}
+
\sqrt{\frac n{R_\infty}}.
\tag{19}
\]
Equation (13) gives
\[
\max_\rho\mu(\rho)
\ll_P
\varepsilon_W W^2.
\tag{20}
\]

Therefore
\[
\sum_\rho |C(\rho)|^2
\le
\sum_\rho \mu(\rho)^2
\le
\left(\max_\rho\mu(\rho)\right)
\sum_\rho\mu(\rho)
\ll_P
\varepsilon_W W^4.
\]

Using (17),
\[
\boxed{
\frac1{p-1}
\sum_\chi
|\widehat C(\chi)|^2
\ll_P
\left(
R_\infty^{-1}
+
\sqrt{\frac n{R_\infty}}
\right)
W^4.
}
\tag{21}
\]

The same bound holds after deleting the principal character:
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
|\widehat C(\chi)|^2
\ll_P
\left(
R_\infty^{-1}
+
\sqrt{\frac n{R_\infty}}
\right)
W^4.
}
\tag{22}
\]

This is a literal nonprincipal B09/Mellin-energy upper on the true weighted carrier.

---

## 9. Fixed-power top-word consequence

On an excess-carrying top word, main proves
\[
K
\ge
n^{1+\Delta/2-o(1)}
\tag{23}
\]
for the full-label support, after normalizing the actual contradiction excess exponent \(\Delta>0\).

Canonical local-transition multiplicity is only \(M^{o(1)}\).

If the physical coefficient effective support satisfies
\[
\boxed{
R_\infty
\ge
K\,M^{-o(1)},
}
\tag{24}
\]
then
\[
\varepsilon_W
\le
n^{-\Delta/4+o(1)}.
\]

Hence
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
|\widehat C(\chi)|^2
\ll
n^{-\Delta/4+o(1)}W^4.
}
\tag{25}
\]

Thus the same fixed-power deficit previously proved only for the principal **count** upgrades to the entire nonprincipal one-character Fourier energy, with original weights still present.

The theorem is stated in terms of \(R_\infty\) precisely to avoid assuming uniform row populations.

If (24) fails, that failure is itself an original-weight heavy-transition inverse.

---

## 10. Exceptional holonomy values are a bounded modular rank-one inverse

For fixed reference transitions, Section 4 gives only \(O_P(1)\) exceptional holonomy values.

Let
\[
\mathcal E_{\rm hol}
\subset\mathbf F_p^\times
\]
be their union on the selected reference cell.

Split
\[
C=C_{\rm gen}+C_{\rm exc}.
\]

The generic part obeys (21)--(22).

If the exceptional fibres have small weighted mass,
\[
\sum_{\rho\in\mathcal E_{\rm hol}}\mu(\rho)
\le
\eta W^2,
\]
they contribute at most \(O(\eta W^4)\) to the Plancherel energy.

Otherwise a positive fraction of the original weighted pair mass lies on a bounded family of modular surfaces satisfying

\[
U(a)V(b)=w_1/w_2
\tag{26}
\]
together with a constant value of the rational function (7).

Thus the exact inverse is:

\[
\boxed{
\text{large one-character ladder energy}
\Longrightarrow
\begin{cases}
\text{small weighted effective support},\\
\text{or a rich modular rank-one B09 correspondence.}
\end{cases}
}
\tag{27}
\]

No characteristic-zero carrier is inferred from one prime.

---

## 11. Relation to the centered A2 scalar kernel

The centered hard-level scalar kernel
\[
K^\circ(t,t')
=
R_{t'-t}
-
\frac{R_tR_{t'}}{R_0}
\]
must be inserted only at the Hilbert/operator stage.

Equation (17) is exactly such a stage: the literal B09 character is retained before the signed fibre sums are squared.

Therefore (21)--(22) provide a legal **upper** endpoint for any centered A2 contraction whose pair coefficient can be placed as
\[
c_{e,f}
=
\langle A_e,A_f\rangle
\]
or is bounded by the corresponding Hilbert norms.

What is not yet proved here is the matching **lower transfer**
from the original centered scalar excess into one particular \(\widehat C(\chi)\) family.

That is now the remaining proof-order question on the generic branch.

---

## 12. Guardrails

This checkpoint does **not**:

- replace the moving denominator by a bare resultant;
- freeze a B09 denominator;
- exactify a one-prime congruence;
- multiply separate numerator and denominator savings;
- replace \(1/N_g\) by unweighted transition counts;
- infer a signed lower from a positive pair count.

It proves a weighted **upper** after the real character has already been inserted.

**Main scalar theorem remains OPEN.**
