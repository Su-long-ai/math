# C08 checkpoint 21 — one-port joint spectral \(S_4\) saves the shared-root load

**Status: PROVED weighted one-port fourth-moment bound. Scalar eighth remains OPEN.**

Checkpoint 20 rewrites the genuine joint voltage/one-character collision energy
as
\[
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}D Y_{\xi,\chi}\|_{HS}^4.
\]

The phase-blind estimate only sees
\[
\|X\|_{HS}^2,\|Y\|_{HS}^2\ll B_tJ_t.
\]

This checkpoint proves the first genuinely signed norm improvement directly
on one port:

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2.
}
\]

The same bound holds for \(Y\).

Since the positive majorant gives
\[
\|X\|_{S_4}^4\le B_t^2J_t^2,
\]
the joint physical spectrum saves the factor
\[
\frac{A_t}{B_t}.
\]

On the C08 hard level,
\[
B_t\ge c\,A_t^2/n
\]
by Cauchy over the \(n\) physical roots, so
\[
A_t/B_t\ll n/A_t\le n^{-\delta+o(1)}.
\]
Thus one port already gains a fixed power on every scalar-failure level.

The estimate keeps the full center record as a Hilbert coordinate; no prefix
flattening is used.

---

## 1. Fixed-level loads

At the selected exact level \(t\), give every physical record \(R\) its true
row weight
\[
w_R=\frac1{N_{g(R)}}.
\]

Use
\[
A_t=\sum_R w_R
=
\sum_g\frac{C_g(t)}{N_g},
\tag{1}
\]
\[
A_x(t)
=
\sum_{R:\,x\in V(R)}w_R,
\tag{2}
\]
\[
B_t
=
\sum_x A_x(t)^2,
\tag{3}
\]
and
\[
J_t
=
\sum_Rw_R^2
=
\sum_g\frac{C_g(t)}{N_g^2}.
\tag{4}
\]

Every four-distinct record contributes its weight to exactly four physical
root buckets, hence
\[
\sum_x A_x(t)\le 4A_t.
\tag{5}
\]

---

## 2. Atomic left-port matrix

Suppress the harmless cross-code refinement for the moment.

For a full center record \(r\) and a port-1 neighbor record \(s\), the
decorated crossed transition has

- graph-boundary root \(a=a(r,s)\);
- genuine voltage label \(\zeta(r,s)\);
- genuine one-character phase \(\nu(r,s)\).

Its reciprocal-row coefficient is
\[
c(r,s)
=
\frac1{N_rN_{g(s)}}.
\tag{6}
\]

Define
\[
X_{\xi,\chi}(a,r)
=
\sum_{\substack{s\\a(r,s)=a}}
c(r,s)
e_p\!\bigl(\xi\zeta(r,s)\bigr)
\chi\!\bigl(\nu(r,s)\bigr).
\tag{7}
\]

All extra exact lifts / A02 codes / endpoint-disjoint restrictions only
delete summands and may be retained as orthogonal decorations.

---

## 3. Expand the averaged \(S_4\) trace

We have
\[
\|X_{\xi,\chi}\|_{S_4}^4
=
\sum_{a,b}\sum_{r,r'}
X(a,r)\overline{X(b,r)}
X(b,r')\overline{X(a,r')}.
\tag{8}
\]

After inserting (7), one obtains quadruples
\[
(s_1,s_2,s_3,s_4)
\]
with boundary pattern
\[
a,b,b,a
\]
attached respectively to centers
\[
r,r,r',r'.
\]

Averaging over \(\xi\) and the one physical character \(\chi\) imposes the
two genuine relations
\[
\zeta_1-\zeta_2+\zeta_3-\zeta_4=0,
\tag{9}
\]
\[
\nu_1\nu_2^{-1}\nu_3\nu_4^{-1}=1.
\tag{10}
\]

These are exactly the joint voltage/one-character closing conditions.

---

## 4. The fourth neighbor has subpower weighted fibre

Fix
\[
r,r',a,b,s_1,s_2,s_3.
\]

The source chord of the fourth crossed transition is fixed by the full
center record \(r'\), and its graph boundary is the already fixed root
\(a\).

Equations (9)--(10) prescribe one live pair
\[
(\zeta_4,\nu_4).
\]

The fixed-source joint fibre from C08 checkpoints 15--16 / the C01 all-row
specialization leaves only \(M^{o(1)}\) physical target chords.  Fixed
\(t\) two-port provenance then leaves only \(M^{o(1)}\) original neighbor
records above those chords.

Therefore
\[
\boxed{
\#\{s_4\text{ completing the fixed seven pieces of data}\}
\le M^{o(1)}.
}
\tag{11}
\]

Since every row population is at least one,
\[
\boxed{
\sum_{s_4\text{ completing}}
\frac1{N_{g(s_4)}}
\le M^{o(1)}.
}
\tag{12}
\]

The zero-phase / bad-denominator outputs only remove generic completions and
remain on their already-paid branches.

---

## 5. Sum the first three neighbors with true boundary loads

The coefficient product in one surviving term is
\[
\frac1{N_r^2N_{r'}^2}
\frac1{
N_{g(s_1)}
N_{g(s_2)}
N_{g(s_3)}
N_{g(s_4)}
}.
\tag{13}
\]

Use (12) for the fourth neighbor.

For fixed boundary \(a\),
\[
\sum_{\substack{s_1\\a(r,s_1)=a}}
\frac1{N_{g(s_1)}}
\ll A_a(t),
\tag{14}
\]
up to the fixed port/role multiplicity.  Likewise
\[
\sum_{\substack{s_2\\a(r,s_2)=b}}
\frac1{N_{g(s_2)}}\ll A_b(t),
\qquad
\sum_{\substack{s_3\\a(r',s_3)=b}}
\frac1{N_{g(s_3)}}\ll A_b(t).
\tag{15}
\]

Hence the full neighbor/boundary sum is bounded by
\[
M^{o(1)}
\left(\sum_a A_a(t)\right)
\left(\sum_b A_b(t)^2\right)
\le
M^{o(1)}A_tB_t.
\tag{16}
\]

Finally
\[
\sum_r\frac1{N_r^2}=J_t,
\qquad
\sum_{r'}\frac1{N_{r'}^2}=J_t.
\tag{17}
\]

Combining (13)--(17) proves
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2.
}
\tag{18}
\]

The right-port proof is identical:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|Y_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2.
}
\tag{19}
\]

---

## 6. Cross-code refined center columns cost only a constant factor

The exact C03 factorization contains both the unrefined center column
\((r,0)\) and the refined columns \((r,\sigma)\).

For fixed \(r\), the \(\sigma\)-classes partition the physical port
neighbors.  Each atomic neighbor therefore appears in

- one unrefined column;
- at most one refined column.

When the fourth trace is expanded, choosing refined/unrefined status on the
four atomic appearances creates at most \(2^4\) copies of the same physical
quadruple.

Thus (18)--(19) remain valid, up to an absolute factor, for the full
\(X_{\xi,\chi},Y_{\xi,\chi}\) used in
\[
K_{\xi,\chi}=X_{\xi,\chi}D Y_{\xi,\chi}.
\]

No number-of-codes factor appears.

---

## 7. Quantified saving over the positive port bound

C03 gives
\[
\|X_{\xi,\chi}\|_{HS}^2
\ll B_tJ_t
\]
by a phase-blind majorant.  Therefore
\[
\|X_{\xi,\chi}\|_{S_4}^4
\le
\|X_{\xi,\chi}\|_{HS}^4
\ll
B_t^2J_t^2.
\tag{20}
\]

The averaged signed theorem (18) replaces one \(B_t\) by \(A_t\).

But Cauchy over the at most \(n\) physical root buckets gives
\[
B_t
=
\sum_xA_x(t)^2
\ge
\frac{\left(\sum_xA_x(t)\right)^2}{n}
\gg
\frac{A_t^2}{n},
\tag{21}
\]
where the fixed factor from four record endpoints is harmless.

Consequently
\[
\boxed{
\frac{A_t}{B_t}
\ll
\frac n{A_t}.
}
\tag{22}
\]

On the C08 hard level
\[
A_t\ge n^{1+\delta-o(1)},
\]
so
\[
\boxed{
A_t/B_t
\le
n^{-\delta+o(1)}.
}
\tag{23}
\]

Hence one genuine joint spectral average already forces a fixed-power
improvement over the positive one-port fourth moment.

---

## 8. First consequence for the full two-port collision operator

Schatten Hölder gives, for each \((\xi,\chi)\),
\[
\|X_{\xi,\chi}D Y_{\xi,\chi}\|_{HS}
\le
\|X_{\xi,\chi}\|_{S_4}
\|Y_{\xi,\chi}\|_{S_4}.
\tag{24}
\]

Using only the uniform positive bound
\[
\|Y_{\xi,\chi}\|_{S_4}^4
\le
B_t^2J_t^2
\]
on one side and averaging (18) on the other yields
\[
\boxed{
\mathcal E_{H,\nu}
\ll
M^{o(1)}
A_tB_t^3J_t^4.
}
\tag{25}
\]

This is not yet the target-scale upper bound, but it is a genuine signed
improvement:
\[
A_tB_t^3J_t^4
=
\frac{A_t}{B_t}
(B_t^4J_t^4)
\le
n^{-\delta+o(1)}
B_t^4J_t^4.
\tag{26}
\]

Thus the joint spectrum provably eats one fixed power from the last positive
carrier.

---

## 9. Exact remaining norm

To close the full joint collision energy, one must avoid using the
phase-blind uniform bound on the second port in (25).

The desired next step is therefore sharply typed:

> control the **same-frequency product**
> \[
> \frac1{p(p-1)}
> \sum_{\xi,\chi}
> \|X_{\xi,\chi}\|_{S_4}^4
> \|Y_{\xi,\chi}\|_{S_4}^4
> \]
> better than applying the signed estimate on one factor and a positive
> supremum on the other.

An independent second character/frequency is not available.  The remaining
question is a diagonal-\((\xi,\chi)\) correlation problem between the two
physical ports.

This is now the only spectral obstruction in the center-state formulation.
