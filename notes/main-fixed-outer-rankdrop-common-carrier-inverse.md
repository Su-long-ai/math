# Fixed-outer rank-drop saturation forces a common center carrier

**Status: PROVED algebraic-combinatorial inverse for the remaining book-local
rank-drop normalization branch. Scalar eighth remains OPEN.**

This continues

- \`notes/b09-a02-fixed-outer-rank-drop-normalization-gate.md\`;
- \`notes/b09-a02-fixed-outer-rank-drop-specialization-split.md\`;
- \`checkpoints/adversarial-verifier-fixed-outer-rank-drop-schwartz-zippel.md\`.

The previous normalization audit shows why the global raw
\(n^7\to n^6\) Schwartz--Zippel saving is not enough: on one selected
root-private synchronized \(K\)-book all \(K^3\) three-leaf walks could, in
principle, lie on the critical carrier.

This note proves that such near-saturation cannot remain a collection of
unrelated fixed-outer surfaces.

> **Near-maximal critical boundary-square mass forces one bounded-degree
> positive-dimensional center carrier which is simultaneously rank-critical
> for almost quadratically many actual outer states.**

Equivalently, the unresolved critical branch has a genuine common-carrier
inverse.  The only alternatives are an identically-critical outer carrier,
a shared center surface, or a shared center curve.

No exactification of the modular Jacobian is used.

---

## 1. Setup on one dyadic root-private book

Fix one dyadic complete root-private synchronized book

\[
\mathcal B,\qquad |\mathcal B|=K,
\]

and one finite physical role refinement.  Let

\[
\mathcal D
\]

be the resulting actual ordered outer/boundary states.  A state
\(d\in\mathcal D\) fixes the two literal target chords

\[
d_1=(A,V),\qquad d_2=(B,W)
\]

and therefore the specialized cleared Jacobian polynomial

\[
F_d(X,j_1,j_2)
=
\mathcal F(X,j_1,j_2;A,V,B,W).
\tag{1}
\]

Its degree is bounded by an absolute constant \(D=D_P\).

There are at most

\[
\boxed{|\mathcal D|\le C_0K^2}
\tag{2}
\]

states, because the ordered outer records contribute \(K(K-1)\) choices
and every physical role/boundary refinement has constant size.

Let

\[
\mathcal R\subseteq\mathcal B,\qquad |\mathcal R|\le K
\]

be the possible center leaves after the same refinement.

For \(d\in\mathcal D\), define

\[
c_d
=
\#\{r\in\mathcal R:F_d(r)=0\},
\tag{3}
\]

where \(F_d(r)=0\) means the actual three center coordinates of \(r\)
lie on the modular rank-drop carrier.

The dyadic critical common-boundary square is, up to the already fixed
\(G^{-8}\) factor,

\[
\sum_{d\in\mathcal D}c_d^2.
\]

Assume for some sufficiently small fixed \(\varepsilon>0\) that

\[
\boxed{
\sum_{d\in\mathcal D}c_d^2
\ge
K^{4-\varepsilon}.
}
\tag{4}
\]

This is the only regime in which the critical carrier can remain
exponent-relevant after the preceding normalization gate.

---

## 2. First separate identically-critical outer states

Let

\[
\mathcal D_{\rm id}
=
\{d:F_d\equiv0\text{ as a center polynomial}\}.
\]

For such a state,

\[
c_d=|\mathcal R|\le K.
\]

If

\[
|\mathcal D_{\rm id}|
\ge
\frac14 K^{2-\varepsilon},
\tag{5}
\]

then the specialization theorem already gives the first terminal inverse:

\[
\boxed{
K^{2-\varepsilon}
\text{ actual outer states lie on the fixed bounded-degree carrier }
c_{\alpha_*}(A,V,B,W)=0.
}
\tag{6}
\]

So assume from now on that (5) fails.

Their contribution to (4) is \(<K^{4-\varepsilon}/4\).
After changing constants, the non-identically-critical family

\[
\mathcal D_*=\mathcal D\setminus\mathcal D_{\rm id}
\]

still satisfies

\[
\boxed{
\sum_{d\in\mathcal D_*}c_d^2
\gg K^{4-\varepsilon}.
}
\tag{7}
\]

Every \(F_d,\ d\in\mathcal D_*\), is a genuine nonzero bounded-degree
surface equation in center space.

---

## 3. Near-max square mass gives a dense center--outer incidence graph

Let

\[
E
=
\sum_{d\in\mathcal D_*}c_d.
\tag{8}
\]

Since \(c_d\le K\),

\[
\sum_dc_d^2\le K\sum_dc_d,
\]

so (7) gives

\[
\boxed{
E\gg K^{3-\varepsilon}.
}
\tag{9}
\]

For a center \(r\in\mathcal R\), put

\[
\deg(r)
=
\#\{d\in\mathcal D_*:F_d(r)=0\}.
\tag{10}
\]

Then

\[
\sum_r\deg(r)=E.
\]

Let

\[
\mathcal R_{\rm hi}
=
\left\{
r:
\deg(r)\ge c_1K^{2-\varepsilon}
\right\},
\tag{11}
\]

where \(c_1>0\) is a sufficiently small absolute constant depending only
on the role multiplicity \(C_0\).

The complementary centers contribute at most \(E/2\), after choosing
\(c_1\) small.  Hence

\[
\sum_{r\in\mathcal R_{\rm hi}}\deg(r)\gg K^{3-\varepsilon}.
\tag{12}
\]

Since \(\deg(r)\le C_0K^2\),

\[
\boxed{
|\mathcal R_{\rm hi}|
\gg
K^{1-\varepsilon}.
}
\tag{13}
\]

So polynomially many actual center leaves are each rank-critical against
almost quadratically many actual outer states.

---

## 4. Three actual outer states share polynomially many high-degree centers

Count ordered triples of distinct outer states through one high center.
Using (11)--(13),

\[
\sum_{r\in\mathcal R_{\rm hi}}
\binom{\deg(r)}3
\gg
K^{7-4\varepsilon}.
\tag{14}
\]

There are \(O(K^6)\) ordered triples of outer states.  Therefore some
three genuine states

\[
d_1,d_2,d_3\in\mathcal D_*
\]

have a common high-center set

\[
\mathcal R_0
=
\{r\in\mathcal R_{\rm hi}:
F_{d_1}(r)=F_{d_2}(r)=F_{d_3}(r)=0\}
\]

with

\[
\boxed{
|\mathcal R_0|
\gg
K^{1-4\varepsilon}.
}
\tag{15}
\]

If the common zero set

\[
V(F_{d_1},F_{d_2},F_{d_3})
\subset\mathbf A^3
\]

were zero-dimensional, affine/projective Bézout would give at most
\(O_D(1)\) geometric points.

Thus for sufficiently large \(K\), (15) forces a positive-dimensional
common irreducible component

\[
\Gamma\subset\mathbf A^3,
\qquad
1\le\dim\Gamma\le2,
\qquad
\deg\Gamma=O_D(1).
\tag{16}
\]

Since a bounded-degree intersection has only \(O_D(1)\) components, one
may choose \(\Gamma\) so that

\[
\boxed{
|\Gamma\cap\mathcal R_{\rm hi}|
\gg
K^{1-4\varepsilon}.
}
\tag{17}
\]

This is already a major strengthening over the preceding local frontier:
three unrelated boundary-specific rank-drop surfaces have collapsed to one
common carrier containing a polynomial fraction of the physical center
book.

---

## 5. If the common component is a curve, almost quadratically many outers contain it

Assume first

\[
\dim\Gamma=1.
\]

Every \(r\in\Gamma\cap\mathcal R_{\rm hi}\) is incident to at least
\(c_1K^{2-\varepsilon}\) outer states.  Hence the total incidence mass
between these centers and all of \(\mathcal D_*\) is

\[
I_\Gamma
\gg
K^{3-5\varepsilon}.
\tag{18}
\]

If a nonzero \(F_d\) does not vanish identically on \(\Gamma\), Bézout gives

\[
\#(V(F_d)\cap\Gamma)
\le
D\deg\Gamma
=
O_D(1).
\tag{19}
\]

All non-containing outer states therefore contribute only

\[
O_D(|\mathcal D_*|)
=
O_D(K^2)
\tag{20}
\]

incidences.

For \(\varepsilon<1/10\), (18) dominates (20).  Consequently at least

\[
\boxed{
K^{2-O(\varepsilon)}
}
\tag{21}
\]

actual outer states satisfy

\[
\boxed{
F_d|_\Gamma\equiv0.
}
\tag{22}
\]

More concretely one may take the exponent \(2-6\varepsilon\) after
absorbing all fixed constants and the large-\(K\) threshold.

Thus a curve branch cannot remain specific to three selected outer states:
the same physical center curve is rank-critical for almost quadratically
many real outer states.

---

## 6. If the common component is a surface, descend once more unless many outers contain it

Now assume

\[
\dim\Gamma=2.
\]

If already

\[
\#\{d:F_d|_\Gamma\equiv0\}
\ge
K^{2-6\varepsilon},
\tag{23}
\]

then we have the same common-carrier conclusion, now with a surface.

So suppose (23) fails.

The incidences (18) must then be carried, up to a lower-order term, by
outer states which do **not** contain \(\Gamma\).  For every such state,

\[
C_d
=
\Gamma\cap V(F_d)
\]

is a bounded-degree curve on the fixed irreducible surface \(\Gamma\).

After discarding centers of small degree inside this curve family, one
retains

\[
\mathcal R_1\subseteq\Gamma\cap\mathcal R_{\rm hi}
\]

with

\[
|\mathcal R_1|
\ge
K^{1-O(\varepsilon)}
\tag{24}
\]

and every \(r\in\mathcal R_1\) lies on

\[
\ge K^{2-O(\varepsilon)}
\]

of the curves \(C_d\).

Count pairs of such curves through \(r\).  Averaging over the
\(O(K^4)\) outer-state pairs yields two distinct outer states
\(d_4,d_5\) for which

\[
\#(\mathcal R_1\cap C_{d_4}\cap C_{d_5})
\ge
K^{1-O(\varepsilon)}.
\tag{25}
\]

Two bounded-degree curves on a fixed bounded-degree irreducible surface
which share no irreducible curve component have only \(O_D(1)\) common
points, by projective Bézout after removing common components.

Therefore \(C_{d_4}\) and \(C_{d_5}\) share an irreducible curve

\[
\Gamma'\subset\Gamma
\]

of degree \(O_D(1)\) containing

\[
K^{1-O(\varepsilon)}
\]

physical high-degree centers.

Apply Section 5 to \(\Gamma'\).  It follows that

\[
\boxed{
F_d|_{\Gamma'}\equiv0
}
\]

for

\[
\boxed{
K^{2-O(\varepsilon)}
}
\]

actual outer states.

Hence the surface case also terminates in a common positive-dimensional
carrier shared by almost quadratically many real outer states.

---

## 7. Main common-carrier inverse

Combining Sections 2--6 gives:

> **Theorem (book-local rank-drop common-carrier inverse).**
> On one dyadic complete root-private synchronized \(K\)-book, assume
> \[
> \sum_dc_d^2\ge K^{4-\varepsilon}
> \]
> for sufficiently small fixed \(\varepsilon>0\).
> Then at least one of the following holds.
>
> 1. **Identically-critical outer carrier.**
>    At least \(K^{2-O(\varepsilon)}\) actual outer states lie on
>    \[
>    c_{\alpha_*}(A,V,B,W)=0.
>    \]
>
> 2. **Shared center carrier.**
>    There is an irreducible
>    \[
>    \Gamma\subset\mathbf A^3_{\mathbf F_p},
>    \qquad
>    1\le\dim\Gamma\le2,
>    \qquad
>    \deg\Gamma=O_P(1),
>    \]
>    containing at least
>    \[
>    K^{1-O(\varepsilon)}
>    \]
>    actual center leaves, such that
>    \[
>    F_d|_\Gamma\equiv0
>    \]
>    for at least
>    \[
>    K^{2-O(\varepsilon)}
>    \]
>    actual outer states.

In particular,

\[
\boxed{
\text{near-max critical boundary square}
\Longrightarrow
\text{one common low-dimensional rank-drop carrier}.
}
\tag{26}
\]

The critical normalization obstruction is no longer allowed to use a
different unrelated surface at every physical boundary.

---

## 8. The shared-carrier condition itself is an outer algebraic condition

Fix the \(\Gamma\) supplied by the theorem.

The condition

\[
F_d|_\Gamma\equiv0
\tag{27}
\]

is algebraic in the four outer coordinates.

Indeed, work in the bounded-degree coordinate ring of \(\Gamma\).  Reduce
the bounded-degree polynomial

\[
\mathcal F(X,j_1,j_2;A,V,B,W)
\]

modulo a bounded Gröbner/Chow presentation for \(\Gamma\).  The remainder
has only \(O_P(1)\) basis monomials, and each remainder coefficient is a
bounded-degree polynomial in

\[
(A,V,B,W).
\]

Thus the outer set

\[
Y_\Gamma
=
\{d:F_d|_\Gamma\equiv0\}
\tag{28}
\]

is a bounded-complexity Zariski-closed set.

There are now only two possibilities.

### 8.1 Proper outer carrier

If

\[
Y_\Gamma\ne\mathbf A^4,
\]

then one nonzero bounded-degree remainder coefficient vanishes on every
one of the \(K^{2-O(\varepsilon)}\) selected actual outer states.

So the near-max critical branch yields a polynomially dense **two-leaf
outer algebraic carrier**.

### 8.2 Universal center-critical carrier

If

\[
Y_\Gamma=\mathbf A^4,
\]

then

\[
\boxed{
\mathcal F(r;A,V,B,W)=0
\quad
\text{for every }r\in\Gamma
\text{ and every outer state}.
}
\tag{29}
\]

Thus \(\Gamma\) is not an adaptive boundary artifact.  It lies in the
universal center-critical scheme obtained by expanding \(\mathcal F\) in
the outer variables and setting all coefficient polynomials in the center
variables equal to zero.

That scheme is fixed once the cubic \(P\) is fixed.

Hence even this exceptional branch has become a **single universal algebraic
carrier**, rather than a family depending on the selected synchronized book.

---

## 9. Interaction with exact-score breadth

The broad-label transfer checkpoint already proves that every
exponent-relevant fixed-outer diffuse boundary is broad in the literal
exact center pair-score \(S(r)\), because one fixed exact score has only
\(M^{o(1)}\) physical center records.

Therefore the center carrier in alternative 2 contains

\[
\boxed{
K^{1-O(\varepsilon)}M^{-o(1)}
}
\tag{30}
\]

distinct exact characteristic-zero center scores.

So the common carrier simultaneously has

- polynomial physical center occupancy;
- polynomial exact-score breadth;
- almost quadratic actual outer support;
- the original fixed exact level and p/q row provenance.

This is substantially stronger than the old statement
“one boundary may have many critical centers.”

---

## 10. What remains

This note does **not** claim that an arbitrary modular shared carrier
\(\Gamma\) is already an exact characteristic-zero curve.

The remaining branches are now sharply separated:

1. **proper outer carrier:** pay/invert the \(K^{2-o(1)}\) two-leaf outer
   incidences on \(Y_\Gamma\);
2. **universal center carrier:** classify the fixed universal critical
   scheme once for the cubic \(P\), then charge any power-rich
   characteristic-zero component by the existing cross-prime carrier
   theorem;
3. **non-saturated critical square:** already gives the required fixed-power
   drop in the boundary-square normalization.

Thus the local rank-drop problem has been converted from an arbitrary
boundary-by-boundary surface family into a **common-carrier or saving**
dichotomy.

The highest-value successor is now the proper-outer branch: use the fact
that its \(K^{2-o(1)}\) incidences come from ordered pairs of leaves of the
same root-private exact-\(h\) synchronized book, not arbitrary points of
\(\mathbf A^4\).
