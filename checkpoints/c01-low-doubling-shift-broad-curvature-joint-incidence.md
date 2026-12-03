# C01 checkpoint — the curved terminal branch contains a low-doubling shift core with superlinear joint (shift, integer-curvature) support

**Status: PROVED joint inverse refinement. Scalar eighth remains OPEN at the physical cubic pullback of the resulting \((a,\omega)\)-incidence.**

Combine the two current terminal facts for one near-max CP73 partner \(f\).

1. **Critical-shift approximate symmetry.**  
   There is a subset
   \[
   A_f^\sharp\subset G_q=\mathbf F_q\times\mathbf F_q^\times
   \]
   with
   \[
   |A_f^\sharp|=K^{1-o(1)},
   \qquad
   |A_f^\sharp(A_f^\sharp)^{-1}|=K^{1+o(1)}.
   \tag{1}
   \]

2. **Broad nonzero exact curvature.**  
   Outside the exact-score BSG branch, all but \(K^{1-c+o(1)}\) critical
   shifts \(a\) have a double-port curvature profile
   \[
   n_a(W),
   \qquad
   W=p\omega\ne0,
   \]
   with effective support
   \[
   \mathfrak R_a^\omega
   =
   \frac{\bigl(\sum_{\omega\ne0}n_a(p\omega)\bigr)^2}
        {\sum_{\omega\ne0}n_a(p\omega)^2}
   \ge K^\rho
   \tag{2}
   \]
   for one fixed \(\rho>0\), while their total nonzero double-port mass is
   \[
   M_a
   :=
   \sum_{\omega\ne0}n_a(p\omega)
   =
   K^{2-o(1)}.
   \tag{3}
   \]

Then there is a common subset
\[
\boxed{
A_f^\circ\subset A_f^\sharp,
\qquad
|A_f^\circ|=K^{1-o(1)}
}
\tag{4}
\]
still satisfying
\[
\boxed{
|A_f^\circ(A_f^\circ)^{-1}|=K^{1+o(1)}
}
\tag{5}
\]
and on which every \(a\in A_f^\circ\) satisfies (2)--(3).

Define the genuine joint weighted incidence
\[
\boxed{
\mathcal N_f(a,\omega)
=
1_{a\in A_f^\circ}\,
n_a(p\omega),
\qquad \omega\ne0.
}
\tag{6}
\]

Its effective joint support
\[
\mathfrak R_f^{a,\omega}
=
\frac{\left(\sum_{a,\omega}\mathcal N_f(a,\omega)\right)^2}
{\sum_{a,\omega}\mathcal N_f(a,\omega)^2}
\]
obeys
\[
\boxed{
\mathfrak R_f^{a,\omega}
\ge
K^{1+\rho-o(1)}.
}
\tag{7}
\]

Thus the non-BSG terminal obstruction is not merely

- a low-doubling finite-field shift set, and separately
- some exact integer curvature spread.

It contains a **superlinear joint physical incidence**
\[
\boxed{
(a,\omega)
\in
G_q\times(\mathbf Z\setminus\{0\})
}
\tag{8}
\]
whose \(a\)-projection is itself an approximate-symmetry set of near-linear
size.

This is the correct object for the next cubic pullback.  A purely formal CRT
Latin--Sidon model can realize the score/lift and abstract subgroup pieces,
but it must now realize this entire superlinear joint \((a,\omega)\)
incidence through the genuine cubic \((\zeta,\nu)\) maps.

No new spectral projector or Fourier variable is introduced.

---

## 1. Intersect the approximate-symmetry core with the curvature-good shifts

Write
\[
|A_f^\sharp|
\ge
K/L
\tag{9}
\]
with
\[
L=K^{o(1)}.
\]

The nonzero-curvature theorem removes at most
\[
K^{1-c+o(1)}
\tag{10}
\]
critical shifts for one fixed \(c>0\).

Since
\[
K/L
\gg
K^{1-c+o(1)},
\]
the intersection
\[
A_f^\circ
=
A_f^\sharp\cap A_{\rm curv}
\tag{11}
\]
satisfies
\[
|A_f^\circ|
=
K^{1-o(1)}.
\]
This proves (4).

Deleting elements cannot enlarge a quotient set, so
\[
A_f^\circ(A_f^\circ)^{-1}
\subset
A_f^\sharp(A_f^\sharp)^{-1}.
\]
Together with (1),
\[
|A_f^\circ(A_f^\circ)^{-1}|
\le
K^{1+o(1)}.
\]
Since
\[
|A_f^\circ|=K^{1-o(1)},
\]
this is exactly (5).

So the curvature-rich shifts may be taken inside the already-physical
low-doubling shift core.

---

## 2. Uniform mass bounds on one good shift

For one \(a\in A_f^\circ\), let
\[
L_a=\sum_Um_a^L(U),
\qquad
R_a=\sum_Vm_a^R(V).
\]

Criticality gives
\[
L_a,R_a\ge K/L.
\tag{12}
\]

The all-boundary point-fibre theorem gives the opposite subpower upper
bound
\[
L_a,R_a\le DK,
\qquad
D=M^{o(1)}.
\tag{13}
\]

The zero-curvature deletion removes only a
\(K^{-c+o(1)}\) fraction on the good-shift set. Hence
\[
\boxed{
M_a
=
\sum_{\omega\ne0}n_a(p\omega)
\ge
K^2/L^{2+o(1)}.
}
\tag{14}
\]

Also trivially
\[
\boxed{
M_a\le D^2K^2.
}
\tag{15}
\]

By the curvature effective-support theorem,
\[
\sum_{\omega\ne0}n_a(p\omega)^2
\le
\frac{M_a^2}{K^{\rho-o(1)}}.
\tag{16}
\]

---

## 3. Total joint mass is cubic scale

Let
\[
M_{\rm tot}
=
\sum_{a\in A_f^\circ}M_a.
\]

Using (4) and (14),
\[
\boxed{
M_{\rm tot}
\ge
K^{3-o(1)}.
}
\tag{17}
\]

The upper bound is likewise
\[
M_{\rm tot}\le K^{3+o(1)}.
\tag{18}
\]

So the joint \((a,\omega)\) incidence retains the full CP73 exponent scale.

---

## 4. Joint collision energy

From (16),
\[
\sum_{a,\omega}\mathcal N_f(a,\omega)^2
\le
K^{-\rho+o(1)}
\sum_{a\in A_f^\circ}M_a^2.
\tag{19}
\]

Use
\[
\sum_aM_a^2
\le
(\max_aM_a)\sum_aM_a.
\]
By (15),
\[
\sum_aM_a^2
\le
D^2K^2M_{\rm tot}.
\tag{20}
\]

Therefore
\[
\boxed{
\sum_{a,\omega}\mathcal N_f(a,\omega)^2
\le
K^{2-\rho+o(1)}M_{\rm tot}.
}
\tag{21}
\]

Now
\[
\mathfrak R_f^{a,\omega}
=
\frac{M_{\rm tot}^2}
{\sum_{a,\omega}\mathcal N_f(a,\omega)^2}
\ge
K^{-2+\rho-o(1)}M_{\rm tot}.
\]
Insert (17):
\[
\boxed{
\mathfrak R_f^{a,\omega}
\ge
K^{1+\rho-o(1)}.
}
\tag{22}
\]

This proves (7).

---

## 5. Ordinary support consequence

Effective support never exceeds ordinary support.  Hence
\[
\boxed{
\#\{(a,\omega):
\mathcal N_f(a,\omega)>0\}
\ge
K^{1+\rho-o(1)}.
}
\tag{23}
\]

In particular, after restricting to the low-doubling shift core, the
terminal physical system still realizes a superlinear number of distinct
finite-field/integer pairs.

This is strictly stronger than merely knowing

\[
|A_f^\circ|=K^{1-o(1)}
\]
and
\[
|\{\omega\}|=K^{\rho-o(1)}
\]
separately: (23) records that the spread survives in the actual joint
incidence.

---

## 6. Exact arithmetic meaning

Every \(a\) is a genuine physical CP70/73 group shift
\[
a=(\Delta\zeta,\Delta\nu)
\in
\mathbf F_q\times\mathbf F_q^\times
\]
(up to the fixed group convention).

Every
\[
\omega
=
\frac{U-V}{p}
\]
is a nonzero **literal integer** curvature built from exact upper
pair-score translations.

Thus (23) is a hybrid finite-field / characteristic-zero incidence.

The formal CRT Latin--Sidon model proves that score/lift bookkeeping plus
an abstract subgroup assignment can imitate the broadness.  What remains
unmodeled is exactly:

\[
\boxed{
a\text{ must be produced by the genuine cubic rational one-port map.}
}
\tag{24}
\]

So the next theorem must use the physical formulas, not another BSG or
matching argument.

---

## 7. Strengthened terminal frontier

Outside the exact-score low-doubling branch, one may now assume:

\[
\boxed{
\begin{array}{l}
\text{one exact nonzero }h,\\
\text{one fixed p-row pair},\\
\text{one synchronized root-private CRT strip},\\
\text{one near-max partner }f,\\
A_f^\circ\subset G_q\text{ with subpower quotient doubling},\\
|A_f^\circ|=K^{1-o(1)},\\
\mathfrak R_f^{a,\omega}\ge K^{1+\rho-o(1)},\\
\omega\ne0\text{ literal integer curvature}.
\end{array}
}
\tag{25}
\]

This is the narrowest current curved-branch inverse.

---

## 8. Successor

The next useful algebraic calculation is a **physical pullback theorem for
\((a,\omega)\)**.

Keep the actual center-pair source states and the four outer records
producing one double-port witness.  Eliminate the outer records only after
retaining

\[
a=(\Delta\zeta,\Delta\nu)
\]
and
\[
p\omega
=
[S(s')-S(s)]-[S(u')-S(u)].
\]

Useful outcomes are:

1. the image in \((a,\omega)\)-space lies on
   \(K^{o(1)}\) bounded-degree exact carriers;
2. every bounded-degree carrier has only subcritical physical occupancy;
3. the map has fixed-power expansion incompatible with (22);
4. a genuine cubic synchronized counterfamily realizes (25).

No global STATUS.md / HANDOFF.md edit is made.
