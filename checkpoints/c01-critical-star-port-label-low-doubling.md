# C01 checkpoint — the broad absolute-shift star forces low-doubling physical one-port label carriers on both ports

**Status: PROVED asymmetric-BSG inverse for the terminal CP73 star. Scalar eighth remains OPEN.**

The preceding checkpoint strengthens C04 CP73 as follows.

For one anchor center-pair \(e_0\) and every terminal partner \(f\), there is
a critical shift set
\[
\mathcal A_f\subset
G_q=\mathbf F_q\times\mathbf F_q^\times
\]
with
\[
|\mathcal A_f|=K^{1-o(1)}
\]
such that for every \(a\in\mathcal A_f\),
\[
A_f(a)=K^{1-o(1)},
\qquad
B_f(a)=K^{1-o(1)}.
\]

This checkpoint converts that broad correlation menu into the standard
structural inverse:

\[
\boxed{
\begin{array}{l}
\text{the anchor and partner LEFT physical one-port label supports contain}\\
K^{1-o(1)}\text{-sized subsets with subpower quotient doubling,}\\[1mm]
\text{and the same is true simultaneously on the RIGHT port.}
\end{array}
}
\tag{1}
\]

All labels are the genuine physical
\[
(\zeta,\nu)
\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Thus the terminal no-saving star carries, for every exponent-relevant
partner, two physical low-doubling one-port label carriers inside the same

- exact nonzero integer \(h\);
- fixed p-row pair;
- synchronized two-prime CRT book;
- root-private support.

This is the cross-correlation analogue of C08's rooted joint-label
low-doubling inverse, now aligned with the actual CP73 double-port star.

---

## 1. Collapse only identical physical labels

For the left port define the label measures
\[
\mu_0(g)
=
\#\{s:\ell_{e_0}(s)=g\},
\qquad
\mu_f(g)
=
\#\{s':\ell_f(s')=g\}.
\]

The all-boundary theorem gives
\[
\boxed{
\|\mu_0\|_\infty,\|\mu_f\|_\infty
\le D,
\qquad
D=M^{o(1)}.
}
\tag{2}
\]

Their total masses are
\[
\|\mu_0\|_1,\|\mu_f\|_1
=
K^{1-o(1)}.
\tag{3}
\]

Let
\[
X_0=\operatorname{supp}\mu_0,
\qquad
X_f=\operatorname{supp}\mu_f.
\]
Then
\[
\boxed{
|X_0|,|X_f|=K^{1-o(1)}.
}
\tag{4}
\]

For a shift \(a\),
\[
A_f(a)
=
\sum_g
\mu_0(g)\mu_f(a^{-1}g).
\tag{5}
\]

So \(A_f(a)\) is the weighted number of label pairs
\[
(x,y)\in X_0\times X_f
\]
with
\[
xy^{-1}=a.
\]

---

## 2. Critical shifts carry almost quadratic left-port pair mass

Use the subpower parameterization from the preceding checkpoint:
\[
|\mathcal A_f|
\ge
K/L,
\qquad
A_f(a)\ge K/L^2
\quad(a\in\mathcal A_f),
\]
where
\[
L=K^{o(1)}
\]
absorbs all harmless subpower factors.

Therefore
\[
\boxed{
\sum_{a\in\mathcal A_f}A_f(a)
\ge
\frac{K^2}{L^3}
=
K^{2-o(1)}.
}
\tag{6}
\]

Every unweighted label pair contributes at most
\[
D^2
\]
to the weighted count because of (2).

Hence there is a bipartite graph
\[
\Gamma_f^L
\subset X_0\times X_f
\]
with
\[
\boxed{
|E(\Gamma_f^L)|
\ge
K^{2-o(1)}
}
\tag{7}
\]
such that every graph edge obeys
\[
\boxed{
xy^{-1}\in\mathcal A_f.
}
\tag{8}
\]

The restricted quotient set therefore has
\[
\boxed{
\left|
\{xy^{-1}:(x,y)\in E(\Gamma_f^L)\}
\right|
\le
|\mathcal A_f|
\le
K^{1+o(1)}.
}
\tag{9}
\]

This is precisely the dense restricted-difference hypothesis for
asymmetric Balog--Szemerédi--Gowers.

---

## 3. Asymmetric BSG gives a full small-quotient pair

Apply the standard graph/asymmetric BSG theorem in the finite abelian group
\(G_q\) to (7)--(9).

There exist
\[
X_0'\subset X_0,
\qquad
X_f'\subset X_f
\]
such that
\[
\boxed{
|X_0'|,|X_f'|
=
K^{1-o(1)}
}
\tag{10}
\]
and
\[
\boxed{
|X_0'(X_f')^{-1}|
=
K^{1+o(1)}.
}
\tag{11}
\]

No spectral coordinate has been added.  This is a pure inverse statement
for the genuine one-port label images already present in CP70.

---

## 4. Each side individually has subpower doubling

Ruzsa's triangle inequality in an abelian group gives
\[
|X_0'(X_0')^{-1}|
\le
\frac{
|X_0'(X_f')^{-1}|^2
}{
|X_f'|
}.
\]

Using (10)--(11),
\[
\boxed{
|X_0'(X_0')^{-1}|
=
K^{1+o(1)}.
}
\tag{12}
\]

Symmetrically,
\[
\boxed{
|X_f'(X_f')^{-1}|
=
K^{1+o(1)}.
}
\tag{13}
\]

Thus both actual left-port label supports contain exponent-full
subpower-doubling subsets.

Because the physical label maps have \(D=M^{o(1)}\) fibres, each subset
lifts back to
\[
K^{1-o(1)}
\]
actual physical outer records.

---

## 5. The same conclusion holds on the right port

Define
\[
\nu_0(g)
=
\#\{u:\rho_{e_0}(u)=g\},
\qquad
\nu_f(g)
=
\#\{u':\rho_f(u')=g\}.
\]

The critical relation uses
\[
B_f(a)
=
\sum_g
\nu_0(g)\nu_f(ag).
\]

For the same shift set \(\mathcal A_f\),
\[
B_f(a)\ge K/L^2.
\]

Repeating Sections 1--4 gives subsets
\[
Y_0'\subset\operatorname{supp}\nu_0,
\qquad
Y_f'\subset\operatorname{supp}\nu_f
\]
with
\[
\boxed{
|Y_0'|,|Y_f'|=K^{1-o(1)}
}
\tag{14}
\]
and
\[
\boxed{
|Y_0'(Y_0')^{-1}|,
\ |Y_f'(Y_f')^{-1}|,
\ |Y_0'(Y_f')^{-1}|
=
K^{1+o(1)}.
}
\tag{15}
\]

The right-port restricted quotients lie in
\[
\mathcal A_f^{-1}.
\]

Hence the *same physical shift menu* controls two simultaneous
low-doubling carriers, one on each companion port.

---

## 6. Relation to C08's rooted low-doubling theorem

C08 proves:

> near equality in one rooted joint-label Young bound forces a large
> low-doubling subset of the actual physical
> \((\zeta,\nu)\) label group.

The present theorem is its terminal cross-correlation analogue.

The extra information here is that the two low-doubling carriers are
simultaneously attached to

- the same anchor center-pair \(e_0\);
- the same partner center-pair \(f\);
- companion left/right ports;
- the same synchronized exact-\(h\) CRT source;
- the same critical quotient menu \(\mathcal A_f\).

So one may no longer model the two ports as independent abstract approximate
groups without violating the physical companion coupling.

---

## 7. Repeated exact-translation branch

On C04 CP74/79's repeated exact-translation branch, retain
\[
\tau,\quad T_*,\quad\beta_*,\quad d_*.
\]

The BSG argument is internal to each surviving partner and costs only
subpower factors.

Therefore one obtains
\[
K^{1-\eta-o(1)}
\]
root-private partner center-pairs for which both physical port-label images
contain \(K^{1-o(1)}\)-sized subpower-doubling subsets while the exact
horizontal translation is the same \(T_*\).

This is the strongest current exact-\(T\) terminal inverse.

---

## 8. What is still not proved

A low-doubling subset of
\[
G_q=\mathbf F_q\times\mathbf F_q^\times
\]
is not automatically a bounded-degree characteristic-zero carrier.

For example, an interval in the additive coordinate with constant
multiplicative coordinate is an abstract low-doubling set.

The existing finite-field one-port counterexamples also show that fixed
quotient phase can coexist with many voltage values locally.

Therefore the next step must use the synchronized physical pullback, not
generic approximate-group classification alone.

The target is now:

> pull one of the low-doubling label subsets through the actual one-port map
> on the fixed-\(h\), fixed-p-row CRT book and prove either
> 
> 1. a bounded-degree exact carrier of above-threshold occupancy, or
> 2. fixed-power expansion in the physical label group.

Because the same conclusion holds on both companion ports, it is enough to
obtain expansion on one port unless the other port supplies a compensating
exact symmetry.

---

## 9. Safe successor

Work with one terminal partner \(f\) and the fixed exact translation \(T_*\).

On a chosen port, retain a \(K^{1-o(1)}\)-record physical subbook whose
joint label set \(L_f\) satisfies
\[
|L_fL_f^{-1}|
=
K^{1+o(1)}.
\]

Then study the graph of the exact physical map
\[
\text{outer record}
\longmapsto
(\zeta,\nu)
\]
together with

- the common literal level \(h\);
- the two fixed p-score rows;
- the exact CRT lift sequence;
- root privacy.

A successful pullback expansion theorem would close the broad-\(a\) branch.
A growing nonexpanding family would be the explicit exact carrier required
by the cross-prime payment theorem.

No global STATUS.md / HANDOFF.md edit is made.
