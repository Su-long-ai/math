# C07 checkpoint 12 — Hilbert-valued two-port Sidon places the missing first-prime gain across all original rows

**Status: PROVED cross-row placement theorem for the genuine same-frequency two-port transform.**
Issue: #28. Branch: research/c07-external-theorems.

C02's weighted two-port Sidon theorem gives the exact same-frequency estimate
on one fixed original row triple. Its stated remaining issue is placement
across all original row triples without copying a center record into
power-many row-triple states.

That placement is lossless at the first-prime scale.

The two ingredients are:

1. the weighted Sidon theorem is valid with Hilbert-valued port
   coefficients and an arbitrary contraction on the shared center space;
2. on a dyadic outer-row block \(N_h\asymp H\), the number of physical score
   rows is at most
   \[
   M^{o(1)}\,p/H,
   \]
   because the rows partition the \(n^2=p^{1+o(1)}\) physical chord set.

Consequently the \(p^{-1}\) voltage normalization exactly pays the coherent
sum over the row-triple copies.

Let
\[
E_t
\]
be the live endpoint-disjoint covariance edge graph at the selected exact
nonzero level and
\[
m_q=\frac1{N_{g(q)}}.
\]
Write
\[
K_t
=
\sum_{(q,r)\in E_t}m_q^2m_r^2.
\]

For the genuine normalized same-frequency two-port amplitude
\[
\widetilde{\mathcal B}_{\xi,\chi}
\]
obtained by inserting the single physical voltage projector \(p^{-1}\) and
the one actual B09 character, the full row synthesis satisfies
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\left|
\widetilde{\mathcal B}_{\xi,\chi}
\right|^2
\ll
M^{o(1)}K_t^2.
}
\tag{1}
\]

No center-to-row-triple copy norm remains.

This supplies exactly the first-prime-scale gain requested by the current
edge-uniform C02 frontier.

---

## 1. Vector-valued weighted Sidon lemma

C02 proves for fixed nonzero \(u,v\), traversal signs
\(\varepsilon_1,\varepsilon_2\), and
\[
\Lambda(c)=\frac{2c+1}{c(c+1)}
\]
the map
\[
\Phi(c,d)
=
\left(
uc+vd,\,
\Lambda(c)^{\varepsilon_1}\Lambda(d)^{\varepsilon_2}
\right)
\]
has the weighted scalar inequality
\[
\sum_{S,P}
\left|
\sum_{\Phi(c,d)=(S,P)}
f(c)g(d)
\right|^2
\le
5\|f\|_2^2\|g\|_2^2.
\]

The same proof gives a Hilbert-valued form.

Let \(\mathcal H\) be any Hilbert space, let
\[
F_c,G_d\in\mathcal H,
\]
and let
\[
D:\mathcal H\to\mathcal H
\]
be any contraction. Then
\[
\boxed{
\sum_{S,P}
\left|
\sum_{\Phi(c,d)=(S,P)}
\langle F_c,DG_d\rangle
\right|^2
\le
5
\left(\sum_c\|F_c\|^2\right)
\left(\sum_d\|G_d\|^2\right).
}
\tag{2}
\]

For every nonexceptional fibre, C02's algebra gives at most three or four
pairs \((c,d)\). Cauchy on that fibre and
\[
|\langle F_c,DG_d\rangle|^2
\le
\|F_c\|^2\|G_d\|^2
\]
give the same finite-fibre bound.

The two opposite-orientation exceptional fibres are matchings:
\[
d=c
\quad\text{or}\quad
d=-c-1.
\]
For either matching,
\[
\left|
\sum_c\langle F_c,DG_{\sigma(c)}\rangle
\right|^2
\le
\left(\sum_c\|F_c\|^2\right)
\left(\sum_d\|G_d\|^2\right).
\]
Adding the nonexceptional and two matching contributions proves (2).

Thus the shared center may stay as an honest Hilbert coordinate throughout
the same-frequency Sidon step.

---

## 2. Row-pair port vectors

Dyadically restrict:

- center rows to
  \[
  N_g\asymp G;
  \]
- first-port outer rows to
  \[
  N_h\asymp H;
  \]
- second-port outer rows to
  \[
  N_k\asymp K.
  \]

For one ordered row pair \((g,h)\), let
\[
K_{g,h}
=
\sum_{\substack{(q,r)\in E_t\\
g(q)=g,\ g(r)=h}}
m_q^2m_r^2.
\tag{3}
\]

For one center row \(g\), define the first-port ratio profile
\[
F_{g,h}(c)\in\ell^2(\mathcal R_g)
\]
by retaining the center record \(q\) as the Hilbert coordinate and summing
only its true \(h\)-row covariance neighbors whose physical gap ratio gives
the voltage coordinate \(c\). Include the exact physical coefficient,
cross-code sign and finite decorations in that vector.

The analogous second-port vector is
\[
G_{g,k}(d)\in\ell^2(\mathcal R_g).
\]

C02's multiplicative-correlation estimate, applied componentwise in the
center coordinate, gives
\[
\boxed{
\sum_c\|F_{g,h}(c)\|^2
\ll
M^{o(1)}
S_{G,H}\,K_{g,h},
}
\tag{4}
\]
where
\[
S_{G,H}\le \min(G,H)
\tag{5}
\]
is the true physical gap-support bound on the dyadic row pair.

Likewise
\[
\boxed{
\sum_d\|G_{g,k}(d)\|^2
\ll
M^{o(1)}
S_{G,K}\,K_{g,k}.
}
\tag{6}
\]

Equation (4) is the Hilbert-valued form of C02's multiplicative Young
estimate for the physical gap correlation. Original exact-\(t\) provenance
and deterministic port selection only restrict the coefficient vectors.

---

## 3. Fixed original row triple

Fix \((g,h,k)\).

The two ports share the same center Hilbert space. The cross-code sign,
finite role selector, or any retained center-local signed multiplier is a
diagonal contraction
\[
D_g
\]
on that space.

The row differences determine the nonzero scalars \(u,v\) in the C02
two-port Sidon map. Therefore (2), (4), and (6) give, after inserting the
single genuine voltage projector normalization \(p^{-1}\),
\[
\boxed{
\left\|
\widetilde{\mathcal B}^{\,g,h,k}
\right\|_{L^2_{\xi,\chi}}
\ll
M^{o(1)}
\frac{
\sqrt{S_{G,H}S_{G,K}}
}{p}
\sqrt{K_{g,h}K_{g,k}}.
}
\tag{7}
\]

Here
\[
\|B\|_{L^2_{\xi,\chi}}^2
=
\frac1{p(p-1)}
\sum_{\xi,\chi}|B_{\xi,\chi}|^2.
\]

This is the vector-valued version of C02's fixed-row-triple estimate. The
center has already been synthesized inside the contraction \(D_g\); it was
not copied into a scalar row-triple state first.

---

## 4. Sum the outer rows for one center row

Let
\[
\mathcal H_H
=
\{h:N_h\asymp H\}.
\]
Since the original score rows partition all ordered physical chords,
\[
\sum_hN_h=n^2.
\]
Thus
\[
\boxed{
|\mathcal H_H|
\ll
\frac{n^2}{H}
=
M^{o(1)}\frac pH.
}
\tag{8}
\]

For one fixed center row \(g\), sum (7) coherently over
\[
h\in\mathcal H_H,
\qquad
k\in\mathcal H_K.
\]

Minkowski gives
\[
\begin{aligned}
\left\|
\sum_{h,k}
\widetilde{\mathcal B}^{\,g,h,k}
\right\|_{L^2_{\xi,\chi}}
&\le
M^{o(1)}
\frac{\sqrt{S_{G,H}S_{G,K}}}{p}
\left(\sum_h\sqrt{K_{g,h}}\right)
\left(\sum_k\sqrt{K_{g,k}}\right).
\end{aligned}
\]

By Cauchy and (8),
\[
\sum_h\sqrt{K_{g,h}}
\le
|\mathcal H_H|^{1/2}
\left(\sum_hK_{g,h}\right)^{1/2},
\]
and similarly for \(k\).

Put
\[
k_{g,H}=\sum_{h\in\mathcal H_H}K_{g,h},
\qquad
k_{g,K}=\sum_{k\in\mathcal H_K}K_{g,k}.
\]

Then
\[
\begin{aligned}
\left\|
\sum_{h,k}
\widetilde{\mathcal B}^{\,g,h,k}
\right\|_{L^2_{\xi,\chi}}
&\ll
M^{o(1)}
\sqrt{
\frac{S_{G,H}}H
\frac{S_{G,K}}K
}
\sqrt{k_{g,H}k_{g,K}}.
\end{aligned}
\tag{9}
\]

Because
\[
S_{G,H}\le\min(G,H)\le H,
\qquad
S_{G,K}\le K,
\]
the prefactor is at most one:
\[
\boxed{
\left\|
\sum_{h,k}
\widetilde{\mathcal B}^{\,g,h,k}
\right\|_{L^2_{\xi,\chi}}
\ll
M^{o(1)}
\sqrt{k_{g,H}k_{g,K}}.
}
\tag{10}
\]

This is the exact row-placement cancellation: the frequency normalization
\(p^{-1}\) has paid the number of possible outer score rows.

---

## 5. Sum the center rows

Now sum (10) over all center rows \(g\) with \(N_g\asymp G\).

Another Cauchy inequality gives
\[
\sum_g\sqrt{k_{g,H}k_{g,K}}
\le
\left(\sum_gk_{g,H}\right)^{1/2}
\left(\sum_gk_{g,K}\right)^{1/2}.
\]

Define the dyadic covariance-edge energies
\[
K_{G,H}
=
\sum_{\substack{g:N_g\asymp G\\
h:N_h\asymp H}}
K_{g,h}.
\]
Then
\[
\boxed{
\left\|
\widetilde{\mathcal B}^{\,G;H,K}
\right\|_{L^2_{\xi,\chi}}
\ll
M^{o(1)}
\sqrt{K_{G,H}K_{G,K}}.
}
\tag{11}
\]

Finally there are only \(O(\log n)\) dyadic row scales. Summing
\((G,H,K)\) by Cauchy/Minkowski costs only \(M^{o(1)}\), and
\[
\sum_{G,H}K_{G,H}=K_t.
\]

Hence
\[
\boxed{
\left\|
\widetilde{\mathcal B}
\right\|_{L^2_{\xi,\chi}}
\ll
M^{o(1)}K_t.
}
\tag{12}
\]

Squaring proves (1).

---

## 6. Why there is no hidden row-triple copy map

The proof never sends one center coefficient to an unweighted direct sum of
all triples \((g,h,k)\).

For a fixed center row \(g\):

- \(h\) and \(k\) are the actual original rows of the two covariance
  neighbors;
- the center record remains in the Hilbert coefficient vectors
  \(F_{g,h}(c)\) and \(G_{g,k}(d)\);
- the two ports are paired by the physical contraction \(D_g\) before the
  Sidon inequality is applied;
- the later coherent sums over \(h,k\) are paid quantitatively by
  \[
  |\mathcal H_H|\le p/H
  \]
  together with
  \[
  S_{G,H}\le\min(G,H).
  \]

Thus the row-triple synthesis is an ordinary norm estimate, not an implicit
Bessel/direct-sum assumption.

This is precisely the typing issue left open in C02's weighted Sidon
checkpoint.

---

## 7. Relation to the covariance-edge frontier

C02's current positive carrier theorem gives
\[
\Theta_{\rm all}
\ll
M^{o(1)}n^2K_t^2.
\]

Equation (1) shows that after the legitimate single voltage projector and
the one actual B09 character are retained, the same two-port edge measure
obeys the spectral square bound
\[
\boxed{
\Theta_{\rm signed}
\ll
M^{o(1)}K_t^2.
}
\tag{13}
\]

Thus the entire explicit factor
\[
n^2\asymp p
\]
from the positive boundary-bucket Cauchy estimate disappears on the genuine
same-frequency signed carrier.

In particular, on the edge-uniform branch
\[
K_t
\le
n^\varepsilon\frac{D_t^2}{n^4},
\]
(13) is at the first-prime scale requested by the current C02 handoff.

This checkpoint does not by itself identify the exact scalar lower
coefficient with \(\Theta_{\rm signed}\). That final comparison belongs to
the integrator/C08 normalization ledger. What is now proved is the missing
cross-row spectral placement theorem: no further row-triple replication
loss is present.

---

## 8. Concentrated branch

The theorem also applies when \(K_t\) is large, but then
\[
K_t^2
\]
may itself be too large to contradict the scalar lower.

So the intrinsic split remains:

1. **edge-uniform:** the missing first-prime spectral factor is now supplied
   by (13);
2. **edge-concentrated:** exploit the genuine small-row bad edge forced by
   large \(K_t\).

No ambient \(B_t\) or \(J_t\) concentration is needed in either statement.

---

## 9. Successor

Two immediate tasks remain.

1. Ask C08/integrator to insert (13) into the exact hard-level lower chain.
   If the legitimate zero-voltage/one-character scalar branch is the same
   \(\Theta_{\rm signed}\), the edge-uniform branch reaches the critical
   line with no analytic gap.
2. Continue independently on edge concentration:
   dyadically localize the \(K_t\)-heavy bad edges in the true small-row
   box and combine the exact row product with B01/C01 phase-or-lift
   structure.

No global STATUS.md or HANDOFF.md edit is made.
