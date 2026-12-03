# C01 checkpoint — every near-max CP73 partner has a broad critical absolute-shift menu

**Status: PROVED strengthening of the terminal double-correspondence star. Scalar eighth remains OPEN.**

C04 CP73 extracts one anchor center-pair \(e_0\) and
\[
|\mathcal F|=K^{1-o(1)}
\]
partners \(f\) satisfying
\[
\boxed{
\langle \sigma_{e_0},\sigma_f\rangle
=
K^{3-o(1)}.
}
\tag{1}
\]

CP73 then selects one group shift
\[
a_f\in G_q
\]
for each partner at which both one-port correlations are large.

The preceding C01 typing audit points out that this selection is not
canonical.  The correct inverse is substantially stronger:

\[
\boxed{
\text{for every near-max partner }f,\ 
K^{1-o(1)}\text{ distinct shifts }a
\text{ are simultaneously double-large.}
}
\tag{2}
\]

Moreover one may fix the same physical anchor-side outer pair
\[
(s_0,u_0)
\]
while retaining

- \(K^{1-o(1)}\) partners \(f\);
- for every retained \(f\), \(K^{1-o(1)}\) distinct critical shifts \(a\);
- for each \((f,a)\), a genuine partner word \((f;s'_{f,a},u'_{f,a})\);
- all these words have the same complete physical word label
  \[
  g_*=\ell_{e_0}(s_0)\rho_{e_0}(u_0).
  \]

Thus the terminal obstruction is not a single-valued absolute-shift graph.
It is a **broad absolute-shift star**.

On C04's repeated exact-translation branch the same conclusion may be
retained, with the already-budgeted small exponent loss, while fixing
\[
\tau,\quad T_*,\quad \beta_*,\quad d_*.
\]

This sharply redirects the CP84 successor: one should classify/pay a broad
\((T_*,a)\)-incidence family, not try to prove that one selected \(a_f\) is
a rational function of the residual center curve.

---

## 1. Cross-correlation notation

For the CP73 anchor \(e_0\) and one partner \(f\), write
\[
A_f(a)
=
A_{e_0,f}(a),
\qquad
B_f(a)
=
B_{e_0,f}(a).
\]

Thus
\[
\langle\sigma_{e_0},\sigma_f\rangle
=
\sum_{a\in G_q}A_f(a)B_f(a).
\tag{3}
\]

The one-port point-fibre theorem gives
\[
\boxed{
A_f(a),B_f(a)\le DK,
\qquad D=M^{o(1)}.
}
\tag{4}
\]

Also
\[
\sum_aA_f(a)\le K^2,
\qquad
\sum_aB_f(a)\le K^2.
\tag{5}
\]

Absorb all exponent-subpower losses in one parameter
\[
L=K^{o(1)},\qquad L\ge4,
\]
so that every partner retained by CP73 satisfies
\[
\boxed{
\sum_aA_f(a)B_f(a)
\ge
\frac{K^3}{L}.
}
\tag{6}
\]

---

## 2. Define the genuinely critical shift set

Put
\[
\boxed{
\mathcal A_f
=
\left\{
a:
A_f(a)\ge \frac K{L^2},
\quad
B_f(a)\ge \frac K{L^2}
\right\}.
}
\tag{7}
\]

The part with
\[
A_f(a)<K/L^2
\]
contributes at most
\[
\frac K{L^2}\sum_aB_f(a)
\le
\frac{K^3}{L^2}.
\tag{8}
\]

Likewise the part with
\[
B_f(a)<K/L^2
\]
contributes at most
\[
\frac{K^3}{L^2}.
\tag{9}
\]

Therefore (6) gives
\[
\boxed{
\sum_{a\in\mathcal A_f}A_f(a)B_f(a)
\ge
\frac{K^3}{2L}
}
\tag{10}
\]
after increasing \(L\) by an absolute factor.

Every summand in (10) is at most
\[
D^2K^2.
\]
Hence
\[
\boxed{
|\mathcal A_f|
\ge
\frac{K}{2LD^2}
=
K^{1-o(1)}.
}
\tag{11}
\]

So broad critical-shift support is not a possible alternative.  It is
**forced for every CP73 near-max partner**.

---

## 3. Each critical shift carries two near-linear correspondence graphs

By definition, for every
\[
a\in\mathcal A_f,
\]
\[
\boxed{
A_f(a),B_f(a)
\ge
K/L^2
=
K^{1-o(1)}.
}
\tag{12}
\]

Because each one-port point fibre is \(D=M^{o(1)}\), each relation uses
\[
K^{1-o(1)}
\]
distinct physical outer records on both its source and target sides.

Thus one partner \(f\) carries \(K^{1-o(1)}\) simultaneous
left/right correspondence shifts, not one.

The subgroup sharpness model from the preceding C01 audit realizes the
extreme case
\[
|\mathcal A_f|=K,
\qquad
A_f(a)=B_f(a)=K.
\]

---

## 4. A fixed anchor outer pair can be chosen without collapsing the shift menu

For one partner \(f\), one critical shift \(a\), and its two correspondence
graphs, count tuples
\[
(a,s,s',u,u')
\]
with
\[
\ell_{e_0}(s)\ell_f(s')^{-1}=a,
\]
\[
\rho_{e_0}(u)\rho_f(u')^{-1}=a^{-1}.
\]

For each critical \(a\), the number of such tuples is
\[
A_f(a)B_f(a)
\ge
K^2/L^4.
\tag{13}
\]

Summing (13) over (11),
\[
\boxed{
\#\{(a,s,s',u,u')\}_f
\ge
K^{3-o(1)}.
}
\tag{14}
\]

Now sum over the CP73 partner family
\[
|\mathcal F|=K^{1-o(1)}.
\]
The total number of
\[
(f,a,s,s',u,u')
\]
tuples is
\[
\boxed{
K^{4-o(1)}.
}
\tag{15}
\]

There are only
\[
K^{2+o(1)}
\]
possible anchor-side outer pairs
\[
(s,u).
\]

Hence one physical pair
\[
\boxed{(s_0,u_0)}
\tag{16}
\]
occurs in
\[
K^{2-o(1)}
\]
tuples.

---

## 5. Convert tuple count to distinct partner-shift incidences

Fix
\[
(f,a,s_0,u_0).
\]

The left equation prescribes
\[
\ell_f(s')
=
a^{-1}\ell_{e_0}(s_0).
\]
The partner one-port point-fibre theorem leaves at most
\[
D
\]
choices for \(s'\).

Similarly the right equation leaves at most
\[
D
\]
choices for \(u'\).

Therefore one fixed
\[
(f,a)
\]
contributes at most
\[
D^2
\]
tuples above the fixed anchor pair (16).

Consequently
\[
\boxed{
\#\{(f,a):
(s_0,u_0)\text{ realizes }a\text{ against }f\}
\ge
K^{2-o(1)}.
}
\tag{17}
\]

For a fixed partner \(f\), the number of distinct such \(a\)'s is at most
\(K^{1+o(1)}\): fixing \(s_0\), every admissible \(a\) is determined by one
value in the image of the \(K\)-leaf map \(\ell_f\).

Thus (17) implies, after one more dyadic pruning, a partner family
\[
\boxed{
\mathcal F_0,\qquad
|\mathcal F_0|=K^{1-o(1)}
}
\tag{18}
\]
such that every
\[
f\in\mathcal F_0
\]
has
\[
\boxed{
K^{1-o(1)}
}
\tag{19}
\]
distinct critical shifts \(a\) realized **using the same anchor inputs**
\[
(s_0,u_0).
\]

This is strictly stronger than CP77, which retained one selected shift per
partner.

---

## 6. Every shift produces the same physical complete word label

For one retained
\[
(f,a),
\]
choose one partner output pair
\[
(s'_{f,a},u'_{f,a})
\]
above \((s_0,u_0)\).

Then
\[
\ell_{e_0}(s_0)
=
a\,\ell_f(s'_{f,a}),
\]
\[
\rho_{e_0}(u_0)
=
a^{-1}\rho_f(u'_{f,a}).
\]

Multiplying in
\[
G_q=\mathbf F_q\times\mathbf F_q^\times,
\]
the shift cancels:
\[
\boxed{
\ell_f(s'_{f,a})\rho_f(u'_{f,a})
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0)
=:g_*.
}
\tag{20}
\]

Hence every retained partner supports
\[
K^{1-o(1)}
\]
distinct physical outer words in the same complete word cell \(g_*\).

Distinct critical shifts give distinct partner output pairs: if the same
\(s'\) occurred for two shifts, the left equation with fixed \(s_0\) would
force those shifts equal.

So (20) is a genuine broad family, not repeated counting of one word.

This recovers the heavy fixed-word cell and additionally records its broad
absolute-shift resolution.

---

## 7. Repeated exact-translation branch

C04 CP74/79 can restrict the terminal star to
\[
K^{1-\eta-o(1)}
\]
partners with fixed
\[
\boxed{
\tau,\quad T_*,\quad \beta_*,\quad d_*.
}
\tag{21}
\]

Perform Sections 1--6 inside that substar.  The only change is the already
budgeted factor \(K^\eta\) in the number of partners.

Thus, after harmless adjustment of the arbitrarily small stability
exponents, one obtains:

\[
\boxed{
\begin{array}{l}
\text{one fixed anchor center-pair }e_0,\\
\text{one fixed anchor outer pair }(s_0,u_0),\\
\text{one fixed exact translation }T_*,\\
\text{one fixed CRT wrap/lift jump},\\
K^{1-\eta-o(1)}\text{ root-private partner center-pairs},\\
\text{and for every partner }K^{1-o(1)}
\text{ distinct double-large }a\text{-shifts}.
\end{array}
}
\tag{22}
\]

Therefore a terminal repeated-\(T_*\) obstruction is automatically
**broad in the absolute correlation shift**.

---

## 8. Consequence for the CP84/C08 successor

The CP84 dimension audit suggested using

\[
(\text{one exact scalar},a_f)
\]
as three coordinates capable of locating the absolute base state
\[
(S,Z,Q).
\]

The present theorem changes the interpretation.

On a no-saving star, one partner does not come with one distinguished
\(a_f\). It comes with
\[
K^{1-o(1)}
\]
valid shifts.

So the next arithmetic theorem cannot merely be

> prove the chosen \(a_f\) is nonconstant on the residual curve.

The correct target is:

> classify the **broad incidence**
> \[
> \{(f,a):a\in\mathcal A_f\}
> \]
> under the fixed exact-\(T_*\), fixed-\(h\), fixed-p-row and root-private
> constraints.

Two viable outcomes remain:

1. broad \(a\)-incidence forces a bounded-degree exact carrier and is paid by
   cross-prime rich-carrier incidence;
2. the broad shift family has a genuine physical symmetry/group action,
   yielding the explicit sharp countermodel which the terminal spectral
   route must isolate.

A bounded critical-shift menu is no longer an exponent-relevant branch of
the CP73 near-max star.

No global STATUS.md / HANDOFF.md edit is made.
