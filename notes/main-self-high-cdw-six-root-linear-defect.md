# Self-high chords: Cushman--Demeter--Wu gives an \(n^{3+o(1)}\) six-root linear-defect gate

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED external-theorem adaptation on the current strict
one-sign cubic tail. This does not by itself close the self-high private
\(C_4\) residual; it adds a new diameter-free six-root physical coordinate
with an optimal fixed-defect cap.

The current self-high frontier uses

\[
r(q)
=
\#\{(a,b)\in A^2:P(a)-P(b)=q\}
\tag{1}
\]

and

\[
R_q
=
\sum_d r(d)r(d-q).
\tag{2}
\]

The self-high chord set is

\[
\mathcal K_V
=
\{q\ne0:r(q)>0,\ R_q\ge V\}.
\tag{3}
\]

The existing scalar sixth-moment identity is

\[
\sum_q r(q)R_q
=
\int_{\mathbb T}|F(\alpha)|^6\,d\alpha.
\tag{4}
\]

This note refines (4) by retaining the **ordinary linear defect** of the
same six physical roots.

The new external input is:

> Adam Cushman, Ciprian Demeter, Shukun Wu,  
> *Near optimal three-fold additive energy bound for points on convex
> curves*, arXiv:2608.12316v3 (2026).  
> For a finite \(X\subset\mathbb R\) and
> \(\gamma(x)=(x,f(x))\) with \(f\) strictly convex,
> \[
> J_3(\gamma(X))
> \ll_\varepsilon |X|^{3+\varepsilon}.
> \]

On the repository's strict one-sign cubic tail,
\[
P(x)=x^3+\kappa x
\]
is strictly convex after the harmless orientation/reflection already used
in the positive-tail reduction, since
\[
P''(x)=6x
\]
has one strict sign there.

Therefore the theorem applies directly to the actual root set \(A\), with
no diameter or interval-length loss.

---

## 1. One self-high anchor plus one \(R_q\) witness is a true six-root collision

Fix an actual ordered anchor chord

\[
(a,b),
\qquad
P(a)-P(b)=q.
\tag{5}
\]

One term of \(R_q\) consists of two actual ordered chords

\[
(x,y),\qquad (u,v)
\]

with

\[
P(x)-P(y)=d,
\qquad
P(u)-P(v)=d-q.
\tag{6}
\]

Subtracting the two equations in (6),

\[
P(x)-P(y)-P(u)+P(v)=q.
\]

Use (5):

\[
\boxed{
P(x)+P(v)+P(b)
=
P(y)+P(u)+P(a).
}
\tag{7}
\]

So the six actual roots form a genuine equality of three cubic scores
against three cubic scores.

Define their ordinary linear defect

\[
\boxed{
H
=
x+v+b-y-u-a.
}
\tag{8}
\]

Then the same physical sextuple satisfies

\[
\boxed{
x+v+b
=
y+u+a+H,
}
\tag{9}
\]

together with the cubic equality (7).

No auxiliary root, prime, or representation is introduced: the six roots
are exactly the two-root anchor already required by \(r(q)>0\) and the
four-root positive witness already counted by \(R_q\).

---

## 2. The self-high witness reservoir may be made fully root-private

The six-root interpretation above is useful only if the positive \(R_q\)
mass is not secretly carried by repeated-root configurations.  On the
current hard branch this can be removed at ordinary fifth-scale cost.

Fix one actual anchor chord

\[
(a,b),\qquad P(a)-P(b)=q\ne0.
\tag{10}
\]

Consider the ordered four-root witnesses counted by \(R_q\),

\[
P(x)-P(y)-P(u)+P(v)=q.
\tag{11}
\]

For any prescribed equality between one witness root and one anchor root,
the number of such witnesses is only

\[
M^{o(1)}n.
\tag{12}
\]

For example, if \(x=a\), then (10)--(11) give

\[
P(v)-P(u)=P(y)-P(b).
\tag{13}
\]

Choose \(y\in A\).  If \(y\ne b\), the right side is one fixed nonzero
cubic chord score, which has only \(M^{o(1)}\) actual ordered lifts
\((u,v)\).  If \(y=b\), then \(u=v\), giving only \(n\) choices.  Hence

\[
\#\{R_q\text{-witnesses}:x=a\}
\le M^{o(1)}n.
\]

The other seven anchor/witness role equalities are identical after
permuting signs.

The same estimate removes internal repetitions among
\((x,y,u,v)\).  For instance \(x=y\) reduces (11) to the fixed nonzero
chord equation

\[
P(v)-P(u)=q,
\]

with \(n\) choices for the repeated value and only \(M^{o(1)}\) choices for
\((u,v)\).  Every other internal equality is handled in the same way;
equalities which force the nonzero scalar \(q\) to vanish are impossible.

There are only \(O(1)\) repetition patterns.  Therefore

\[
\boxed{
\#\{\text{non-private }R_q\text{-witnesses relative to }(a,b)\}
\le M^{o(1)}n.
}
\tag{14}
\]

Consequently, whenever

\[
R_q\ge V,\qquad
V\gg M^{o(1)}n,
\]

every actual self-high anchor chord carries

\[
\boxed{
\gg V
}
\tag{15}
\]

ordered four-root witnesses for which all six roots

\[
a,b,x,y,u,v
\]

are pairwise distinct.

The current hard dyads satisfy exactly this regime:
\(V\ge n^{1+\delta-o(1)}\) for a fixed \(\delta>0\).
Hence the Cushman--Demeter--Wu defect decomposition below may be imposed on
a genuinely private six-root reservoir without losing exponent-scale mass.

No random thinning is needed, and the selected witness remains an original
positive \(R_q\) record.


---

## 3. The quadratic defect may be retained or summed out for free

For the same six roots define the signed quadratic defect

\[
\boxed{
K
=
x^2+v^2+b^2-y^2-u^2-a^2.
}
\tag{16}
\]

Together with (7)--(9), the full degree-\((1,2,3)\) signed moment vector is

\[
\boxed{
(H,K,0).
}
\tag{17}
\]

Equivalently, if the \(R_q\) witness is regarded as the original four-root
row with lower raw moments

\[
D_1=x+v-y-u,
\qquad
D_2=x^2+v^2-y^2-u^2,
\]

and the anchor chord has

\[
J_0=a-b,
\qquad
Q_0=a^2-b^2,
\]

then

\[
\boxed{
H=D_1-J_0,
\qquad
K=D_2-Q_0.
}
\tag{18}
\]

Thus the six-root coordinate lives in exactly the same ordinary/quadratic
lower-moment plane as the current rooted face labels, but with a different
physical provenance: it is the difference between a genuine \(q\)-level
four-root row and its genuine self-high binary anchor.

For a fixed pair \((H,K)\), the usual degree-three Vinogradov mean-value
bound would already give an \(n^{3+o(1)}\) six-root cap.

The Cushman--Demeter--Wu theorem is stronger in precisely the direction
needed here:

\[
\boxed{
\sum_K
N_6(H,K)
=
N_6(H)
\ll_\varepsilon n^{3+\varepsilon}.
}
\tag{19}
\]

So after the ordinary defect \(H\) is fixed, the quadratic defect may be

- retained as an additional genuine Hilbert/incidence label, or
- summed out completely,

with **no further root-power cost**.

This is the useful bridge to the current \((H,K)\) rooted face-label plane.
It does not identify the two physical labels, but it removes any analytic
penalty for keeping the six-root quadratic coordinate until a later
same-carrier coupling is available.


---

## 4. Fixed \(H\) is bounded by the three-fold curve energy

Let

\[
\nu(s,t)
=
\#\{
(x_1,x_2,x_3)\in A^3:
x_1+x_2+x_3=s,\ 
P(x_1)+P(x_2)+P(x_3)=t
\}.
\tag{10}
\]

The Cushman--Demeter--Wu theorem is exactly

\[
\boxed{
\sum_{s,t}\nu(s,t)^2
\ll_\varepsilon n^{3+\varepsilon}.
}
\tag{11}
\]

For one fixed integer \(H\), the number of ordered sextuples satisfying

\[
x_1+x_2+x_3-(x_4+x_5+x_6)=H,
\]
\[
P(x_1)+P(x_2)+P(x_3)
=
P(x_4)+P(x_5)+P(x_6)
\tag{12}
\]

is

\[
N_6(H)
=
\sum_{s,t}\nu(s,t)\nu(s-H,t).
\tag{13}
\]

By Cauchy and translation invariance of the \(\ell^2\) norm,

\[
\begin{aligned}
N_6(H)
&\le
\left(\sum_{s,t}\nu(s,t)^2\right)^{1/2}
\left(\sum_{s,t}\nu(s-H,t)^2\right)^{1/2}\\
&=
\sum_{s,t}\nu(s,t)^2.
\end{aligned}
\]

Hence, uniformly for **every** integer \(H\),

\[
\boxed{
N_6(H)
\ll_\varepsilon
n^{3+\varepsilon}.
}
\tag{14}
\]

The external theorem is stated for zero displacement; (14) is the exact
shifted form needed here and follows formally from its collision bound.

---

## 5. Exact decomposition of the old sixth-moment stock by \(H\)

Let

\[
N(q,H)
\]

count the choices of

\[
(a,b;x,y;u,v)
\]

appearing in Sections 1--2 with anchor score \(q\) and ordinary defect
\(H\).

For fixed \(q\), summing over \(H\) simply forgets the ordinary coordinate:

\[
\boxed{
\sum_H N(q,H)
=
r(q)R_q.
}
\tag{15}
\]

Summing over \(q\),

\[
\boxed{
\sum_{q,H}N(q,H)
=
\sum_q r(q)R_q.
}
\tag{16}
\]

But the roles in (7)--(9) determine \(q\) from the sextuple:

\[
q=P(a)-P(b).
\]

Therefore, for each fixed \(H\),

\[
\boxed{
\sum_q N(q,H)
\le
N_6(H)
\ll_\varepsilon n^{3+\varepsilon}.
}
\tag{17}
\]

Thus (16) is a decomposition of the scalar sixth-moment stock into
diameter-free physical linear-defect fibres, each of size at most
\(n^{3+o(1)}\).

This is stronger information than the old scalar interpolation bound after
one \(H\)-fibre has been exposed.

---

## 6. Consequence for self-high chords

On \(\mathcal K_V\),

\[
r(q)\ge1,
\qquad
R_q\ge V.
\]

Therefore

\[
\sum_H N(q,H)
=
r(q)R_q
\ge V.
\tag{18}
\]

For any supplied set of ordinary defects

\[
\mathcal H\subset\mathbb Z,
\]

the total self-high six-root witness mass lying in that menu satisfies

\[
\begin{aligned}
\sum_{q\in\mathcal K_V}
\sum_{H\in\mathcal H}N(q,H)
&\le
\sum_{H\in\mathcal H}N_6(H)\\
&\ll_\varepsilon
|\mathcal H|\,n^{3+\varepsilon}.
\end{aligned}
\tag{19}
\]

Consequently, if a subset

\[
\mathcal Q\subset\mathcal K_V
\]

has the property that at least a fraction \(\theta>0\) of each chord's
positive witness mass lies in \(\mathcal H\),

\[
\sum_{H\in\mathcal H}N(q,H)
\ge
\theta\,r(q)R_q
\ge
\theta V
\qquad(q\in\mathcal Q),
\tag{20}
\]

then

\[
\boxed{
|\mathcal Q|
\ll_\varepsilon
\frac{|\mathcal H|\,n^{3+\varepsilon}}
{\theta V}.
}
\tag{21}
\]

This is a genuine support theorem on the original positive witnesses.

At the critical top scale

\[
V\asymp n^2,
\]

it becomes

\[
\boxed{
|\mathcal Q|
\ll_\varepsilon
\theta^{-1}|\mathcal H|\,n^{1+\varepsilon}.
}
\tag{22}
\]

Thus a sublinear ordinary-defect menu cannot carry an \(n^2\)-sized
self-high chord population with a fixed positive share of its actual
\(R_q\) witness mass.

---

## 7. Weighted defect distribution and entropy alternative

Put

\[
W_H
=
\sum_{q\in\mathcal K_V}N(q,H).
\tag{23}
\]

Then by (17),

\[
\boxed{
\|W\|_\infty
\ll_\varepsilon n^{3+\varepsilon}.
}
\tag{24}
\]

Its total mass is

\[
\sum_H W_H
=
\sum_{q\in\mathcal K_V}r(q)R_q
\ge
V|\mathcal K_V|.
\tag{25}
\]

Hence the ordinary-defect support satisfies

\[
\boxed{
|\{H:W_H>0\}|
\gg_\varepsilon
\frac{V|\mathcal K_V|}
{n^{3+\varepsilon}}.
}
\tag{26}
\]

More quantitatively, after normalizing

\[
p_H
=
W_H/\sum_H W_H,
\]

\[
\boxed{
\|p\|_\infty
\ll_\varepsilon
\frac{n^{3+\varepsilon}}
{V|\mathcal K_V|}.
}
\tag{27}
\]

So a large self-high chord set automatically produces broad genuine
six-root ordinary-defect support.

At the extremal scale

\[
V\asymp n^2,\qquad
|\mathcal K_V|\asymp n^2,
\]

one gets at least

\[
\boxed{
n^{1-o(1)}
}
\tag{28}
\]

effective ordinary-defect values.

This root-power breadth is obtained without Lai--Wu and at six-root rather
than eight-root arity.

---

## 8. Relation to the current ordinary-curl frontier

The coordinate \(H\) in (8) is not the Hamiltonian ordinary curl of one
hollow \(C_4\).

It is a lower-arity physical coordinate attached to

\[
\text{one actual chord anchor }q
+
\text{one actual }R_q\text{ witness}.
\]

Therefore (14) must not be substituted directly for the eight-root
fixed-curl Lai--Wu theorem.

Its correct role is earlier:

- the self-high condition \(R_q\ge V\) already carries a large six-root
  witness reservoir;
- that reservoir cannot concentrate on a short ordinary-defect menu;
- a future coupling theorem may try to choose these six-root witnesses
  compatibly with the high-compatible rooted books / raw face labels.

If such compatibility is obtained, the current broad Hamiltonian-curl
branch would acquire a diameter-free lower-arity input.

No compatibility is claimed here.

---

## 9. Why this does not immediately improve \(E^+(\mathcal K_V)\)

The pure scalar energy bound at the top scale is short by one root factor.

Equation (14) does not automatically restore that factor because the
six-root linear defect \(H\) may itself range over \(n^{1+o(1)}\) or more
values.  Summing the fixed-\(H\) bound loses precisely that breadth.

Thus the lawful conclusion is a dichotomy:

\[
\boxed{
\text{short six-root ordinary-defect menu}
\quad\text{is payable,}
}
\]

while

\[
\boxed{
\text{an unclosed self-high family is broad in a genuine ordinary
six-root coordinate.}
}
\]

This is analogous to, but lower-arity than, the current broad raw-curl
normal form.

---

## 10. External reference and version

The theorem used above is from:

Adam Cushman, Ciprian Demeter, Shukun Wu,  
**Near optimal three-fold additive energy bound for points on convex
curves**, arXiv:2608.12316v3, revised 24 August 2026.

The only imported statement is

\[
J_3(\gamma(A))
\ll_\varepsilon n^{3+\varepsilon}
\]

for a strictly convex planar graph.

The shifted fixed-\(H\) estimate (14) is proved here by Cauchy from that
statement and does not require an additional external theorem.

**Main scalar eighth remains OPEN.**
