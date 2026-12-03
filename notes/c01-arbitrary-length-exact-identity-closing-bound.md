# C01 checkpoint — arbitrary fixed length has bounded exact identity-capable closing fibre

**Status: PROVED exact/full-series fixed-prefix theorem on the finite simple
B04 branch chart. Scalar eighth remains OPEN.**

The existing exact B04 completion theorem treats a four-edge cycle.  The
argument does not depend on the number four.  For every fixed path/cycle
length \(k\), fixing the first \(k-1\) physical edge records and the graph
endpoints of the closing edge leaves only \(O_k(1)\) physical closing
records on which the **exact composed B04 correspondence can have an
identity component**, after all finite simple leading branches are included.

A convenient uniform bound is

\[
\boxed{9\,3^{k-1}}
\]

on the finite nonzero simple-multiplier chart, before harmless bounded chart
bookkeeping.

This is an exact necessary-condition argument for full correspondence
identity.  No finite jet is asserted to determine the full return map.

---

## 1. Exact edge correspondence and its three finite leading branches

Depress the fixed cubic

\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For a native edge \(e=(D,C,A,B)\) at fixed exact nonzero level \(t_e\),
put

\[
r=C-D\ne0,\qquad
\alpha=\frac{A-B}{r},\qquad
L=\frac{B-D}{r},
\]

and

\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1.
\]

In the exact B04 coordinates \(W=3aD'\), \(\Delta=3ar\), the edge
correspondence is

\[
A_2\Delta^3+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta
=27a^2t_e.
\tag{1}
\]

At infinity, with \(W'=\mu W+o(W)\),

\[
(\mu-1)Q_e(\mu)=0,
\]

where

\[
Q_e(\mu)
=
A_2(\mu-1)^2
+3A_1(\mu-1)
+3(\alpha-1).
\tag{2}
\]

Thus every genuine edge has at most three finite leading branches:

\[
\boxed{
\mu=1
\quad\text{or at most two roots of }Q_e.
}
\tag{3}
\]

On a simple branch, write

\[
W'
=
\mu W+\frac{\nu}{W}+\frac{\xi}{W^2}+O(W^{-3}).
\]

For the unit branch,

\[
\boxed{
\mu=1,\qquad
\nu=0,\qquad
\xi=\frac{9a^2t_e}{\alpha-1}.
}
\tag{4}
\]

Traversal in the reverse direction uses the inverse branch; in particular
its leading multiplier is \(\mu^{-1}\).  Hence every oriented edge still
has at most three finite nonzero choices of leading multiplier.

---

## 2. Fix a length-\(k\) prefix

Consider an oriented closed word

\[
\mathcal C
=
e_1^{\varepsilon_1}
\cdots
e_k^{\varepsilon_k},
\qquad
\varepsilon_i\in\{\pm1\},
\]

with fixed nonzero exact edge levels.  Fix the first \(k-1\) physical
records, all their branch charts, and the graph endpoints \((D_k,C_k)\) of
the closing record.

For each of the first \(k-1\) edges choose one of its at most three finite
simple leading branches.  There are at most

\[
\boxed{3^{k-1}}
\tag{5}
\]

such branch assignments.

Let \(M_{\rm pre}\ne0\) be the resulting leading multiplier of the fixed
prefix, including the traversal signs.

If the **exact** full return correspondence has an identity component, its
leading multiplier must be one.  Therefore the native leading multiplier
of the closing edge is forced to one prescribed finite nonzero value
\(\mu_*\) (or its reciprocal, according to \(\varepsilon_k\)):

\[
\boxed{
\mu_k=\mu_*.
}
\tag{6}
\]

The closing physical roots \((A_k,B_k)\) lie on the exact level curve with
the graph pair \((D_k,C_k)\) fixed.

As in the existing C4 theorem, in depressed sum/difference coordinates this
closing curve is a geometrically irreducible cubic on the retained
four-distinct positive-tail chart.

---

## 3. Nonunit forced multiplier: at most nine closing records

Assume

\[
\mu_*\ne1.
\]

Then \(\mu_*\) must be a root of the closing edge polynomial:

\[
Q_k(\mu_*)=0.
\tag{7}
\]

For fixed \(\mu_*\), equation (7) is a polynomial of total degree at most
three in the closing shape variables \((\alpha_k,L_k)\).

It cannot contain the exact closing level cubic as a component.  Indeed, in
the linearly independent basis

\[
(A_2,A_1,\alpha-1,1)
\]

the branch equation (7) has zero constant coefficient, whereas the exact
nonzero-level equation contains the nonzero constant term proportional to
\(-t_k/a\).

Therefore the two cubics have no common component.  Bézout gives

\[
\boxed{
\#\{\text{closing physical records with the forced }
\mu_*\ne1\}
\le9.
}
\tag{8}
\]

Endpoint-disjointness and all selector/code restrictions only thin this
set.

---

## 4. Unit forced multiplier: at most three closing records

Now suppose

\[
\mu_*=1.
\]

Then the prefix multiplier is already exactly the value required so that the
unit closing branch can make the total multiplier one.

Exact identity also forces the \(W^{-2}\) coefficient of the full return
germ to vanish.

The first \(k-1\) branch choices are fixed, so after composing the prefix
write its fixed state as

\[
W_{k-1}
=
W+
\frac{H_{\rm pre}}{W}
+
\frac{J_{\rm pre}}{W^2}
+O(W^{-3})
\]

after the harmless fixed leading scaling has been normalized.

Appending the unit closing branch contributes, up to a fixed nonzero sign
and fixed prefix scaling,

\[
\frac{9a^2t_k}{\alpha_k-1}
\]

to the \(W^{-2}\) coefficient.  Consequently exact identity implies one
equation

\[
J_{\rm pre}
+
c_{\rm pre}
\frac{9a^2t_k}{\alpha_k-1}
=0,
\qquad
c_{\rm pre}\ne0.
\tag{9}
\]

If \(J_{\rm pre}=0\), equation (9) has no solution on the simple unit
branch because \(t_k\ne0\).

Otherwise (9) fixes exactly one value of \(\alpha_k\).  A line

\[
\alpha_k=\text{constant}
\]

meets the irreducible closing cubic in at most three points.  The ramified
line \(\alpha_k=1\), if reached as a chart boundary, is paid by the same
degree-three intersection bound and belongs to the existing B04
ramification ledger.

Thus

\[
\boxed{
\#\{\text{closing records on the forced unit branch capable of exact
identity}\}
\le3.
}
\tag{10}
\]

Again, (9) is only a necessary condition for exact identity, so using it for
an upper bound does not make any finite-jet converse claim.

---

## 5. Uniform arbitrary-length bound

For each of the at most \(3^{k-1}\) prefix branch assignments, the forced
closing multiplier is either nonunit, giving at most nine records by (8), or
unit, giving at most three by (10).

Hence on the finite nonzero simple chart,

\[
\boxed{
\#\{e_k:
\text{the exact length-}k\text{ return correspondence can contain the
identity}\}
\le
9\,3^{k-1}.
}
\tag{11}
\]

The bound is uniform in

- the first \(k-1\) physical records;
- the closing graph endpoints;
- the nonzero exact levels;
- the common first-prime / A02 / A03 / B03 selector decorations.

For fixed \(k\), all omitted projective/ramified chart pieces are
bounded-degree pieces already isolated in the B04 chart bookkeeping; adding
them changes only the \(O_k(1)\) constant.

---

## 6. Exact/full-series meaning

Equation (11) is stronger in scope than the all-unity two-closer theorem:
it includes the two nontrivial leading branches of every edge and asks for
an **identity component of the exact composed correspondence**.

It still does not say that a finite number of Laurent coefficients determine
the correspondence.  The logical direction is only

\[
\text{exact identity}
\Longrightarrow
\text{multiplier condition}
\Longrightarrow
\text{one of the bounded closing sets above}.
\]

Therefore the fixed-finite-jet voltage no-go is irrelevant to the validity of
(11).

---

## 7. Consequence for the hard theta

The C08/A05 hard-level theta has fixed arm length \(k\) and globally
root-private/rainbow physical edges.  Any two arms produce an exact
length-\(2k\) closed word.

Equation (11), applied at length \(2k\), shows that no exact identity
collision can have a polynomial **last-edge completion** fibre once all
other physical edges are fixed, even after all finite B04 leading branches
are allowed.

Combined with the previous full-path-code checkpoint, every remaining
power-size exact-identity family must therefore be distributed over several
turn-code coordinates / physical edges.  Neither path decoding nor the final
B04 branch choice carries the missing power.

The next target is an aggregate theorem for those distributed exact
identity collisions, preferably by pulling the exact identity condition
back to the full augmented B03 code and showing that no positive-dimensional
code component is mapped to one fixed exact correspondence.

No global STATUS.md or HANDOFF.md edit is made.
