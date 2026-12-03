# C01 audit — C07 checkpoint 12 closes the first spectral moment, not the C08 collision fourth moment

**Status: PROVED moment-typing audit / NO-GO for a premature edge-uniform closure claim.**

C07 checkpoint 12 proves a real and important theorem:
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
It also correctly removes the center-to-row-triple copy loss.

However, (1) is **not yet** the upper bound required by C08's joint
collision lower.

The C08 collision is a second moment of the already-quadratic two-port
spectral mass:
\[
\boxed{
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
}
\tag{2}
\]

Equivalently, with
\[
\mathcal F(\xi,\chi)
:=
\|K_{\xi,\chi}\|_{HS}^2,
\]
C08 requires control of
\[
\boxed{
\mathbb E_{\xi,\chi}\mathcal F(\xi,\chi)^2.
}
\tag{3}
\]

C07 checkpoint 12 supplies the analogue of
\[
\boxed{
\mathbb E_{\xi,\chi}\mathcal F(\xi,\chi)
\ll
M^{o(1)}K_t^2,
}
\tag{4}
\]
after the boundary-Hilbert typing is made explicit.

Even granting the strongest possible identification of its
\(\widetilde{\mathcal B}\) with the correctly typed two-port spectral mass,
(4) does **not** imply (3) at scale \(K_t^4\).

Using only the existing positive carrier as a pointwise majorant gives
\[
\mathcal F(\xi,\chi)
\le
M^{o(1)}n^2K_t^2,
\tag{5}
\]
and hence
\[
\begin{aligned}
\mathbb E\mathcal F^2
&\le
(\sup\mathcal F)\,
(\mathbb E\mathcal F)\\
&\ll
M^{o(1)}
n^2K_t^4.
\end{aligned}
\tag{6}
\]

Equation (6) is exactly the current C02 positive collision bound.  The
missing
\[
n^2\asymp p
\]
has not disappeared; it has moved from the first moment into **frequency
concentration of the first-moment mass**.

Thus C07 checkpoint 12 should be integrated as:

> **first spectral moment / cross-row placement: CLOSED;**
>
> **second frequency moment / spectral delocalization: OPEN.**

This audit is independent of the secondary question of whether the boundary
indices \((a,b)\) are carried as an explicit Hilbert output in checkpoint
12.  Even if that bookkeeping is upgraded perfectly, the moment gap (4)
versus (3) remains.

---

## 1. C08's exact collision moment

C08 proves
\[
\mathcal F(\xi,\chi)
=
\sum_C
w(C)e_p(\xi H(C))\chi(\nu(C))
=
\|K_{\xi,\chi}\|_{HS}^2
\ge0.
\tag{7}
\]

Therefore
\[
\mathcal E_{H,\nu}
=
\mathbb E_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2
=
\mathbb E_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
\tag{8}
\]

The hard scalar lower is
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}{n^{16}}.
}
\tag{9}
\]

Any edge-uniform closure theorem must upper-bound **the same fourth
Schatten moment**.

---

## 2. What C07 checkpoint 12 actually proves

C07 starts from one genuine same-frequency two-port amplitude, keeps the
center record as a Hilbert coordinate, and applies the vector-valued
weighted Sidon theorem before coherently summing the original row triples.

The final result is
\[
\boxed{
\|\widetilde{\mathcal B}\|_{L^2_{\xi,\chi}}
\ll
M^{o(1)}K_t.
}
\tag{10}
\]
Hence (1).

This is exactly the right strength for a **quadratic spectral quantity**.
It proves that the explicit first-prime factor lost by the positive
boundary-bucket Cauchy estimate is absent at the first spectral moment.

What it does not estimate is
\[
\|\widetilde{\mathcal B}\|_{L^4_{\xi,\chi}}^4,
\tag{11}
\]
nor, in the boundary-matrix formulation,
\[
\mathbb E_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
\tag{12}
\]

---

## 3. The old \(n^2\) returns under the trivial \(L^\infty\times L^1\) step

C02's positive two-port theorem gives
\[
\Theta_{\rm all}
\ll
M^{o(1)}n^2K_t^2.
\tag{13}
\]

Every unit-modulus spectral twist is pointwise dominated by the
corresponding positive carrier.  Thus, for the correctly typed quadratic
spectral mass,
\[
\boxed{
\sup_{\xi,\chi}\mathcal F(\xi,\chi)
\ll
M^{o(1)}n^2K_t^2.
}
\tag{14}
\]

Combine the first-moment gain
\[
\mathbb E\mathcal F
\ll
M^{o(1)}K_t^2
\tag{15}
\]
with (14):
\[
\boxed{
\mathbb E\mathcal F^2
\le
(\sup\mathcal F)(\mathbb E\mathcal F)
\ll
M^{o(1)}n^2K_t^4.
}
\tag{16}
\]

This is precisely C02 checkpoint 44's current live bound.

So checkpoint 12 has not failed; it has identified the remaining
obstruction sharply:

\[
\boxed{
\text{the whole residual }p\text{-loss is a second-frequency-moment
concentration problem.}
}
\tag{17}
\]

---

## 4. Edge-uniform exponent check

On the edge-uniform branch
\[
K_t
\le
n^\varepsilon\frac{D_t^2}{n^4}.
\tag{18}
\]

If one had the true frequency-delocalized estimate
\[
\boxed{
\mathbb E\mathcal F^2
\ll
M^{o(1)}K_t^4,
}
\tag{19}
\]
then
\[
\mathbb E\mathcal F^2
\ll
M^{o(1)}
\frac{D_t^8}{n^{16-4\varepsilon}},
\tag{20}
\]
which is at the C08 hard lower scale
\[
D_t^8n^{-16-o(1)}.
\]

By contrast (16) gives
\[
D_t^8n^{-14+4\varepsilon+o(1)},
\]
leaving exactly \(n^2\).

Thus (19), not (1), is the exact edge-uniform closure target.

---

## 5. Boundary-index typing is a separate, weaker issue

C02's original ratio correlation is written
\[
C_{a,b}(\alpha),
\]
with physical boundary indices explicit.

C07 checkpoint 12 packages the shared center as a Hilbert coordinate but
suppresses the final \((a,b)\) notation in its scalar
\(\widetilde{\mathcal B}\).

One may strengthen the vector-valued Sidon argument by retaining
\((a,b)\) in an output Hilbert space; the finite-fibre proof is stable under
Hilbert-valued coefficients.

But even if this upgrade is made, it yields only the first moment
\[
\mathbb E\|K_{\xi,\chi}\|_{HS}^2
\lesssim K_t^2.
\tag{21}
\]

The C08 collision still asks for the second moment of the left side.

Therefore boundary bookkeeping cannot by itself close the remaining gap.

---

## 6. Correct integration of C07 checkpoint 12

The durable dependency ledger should now read:

1. fixed-row-triple weighted Sidon: **PROVED**;
2. Hilbert-valued center retention: **PROVED**;
3. coherent summation over all original rows at first-prime scale:
   **PROVED by C07 checkpoint 12**;
4. first spectral moment:
   \[
   \mathbb E\mathcal F\ll M^{o(1)}K_t^2
   \]
   **PROVED**;
5. second spectral moment:
   \[
   \mathbb E\mathcal F^2\ll M^{o(1)}K_t^4
   \]
   **OPEN**;
6. trivial interpolation gives only
   \[
   n^2K_t^4,
   \]
   reproducing the known barrier.

This is the exact moment-typing correction required before claiming
edge-uniform closure.

---

## 7. Successor

Do **not** spend the next pass on another row-placement theorem.

The unique edge-uniform analytic target is now a second-frequency-moment
estimate for the same C07 Sidon carrier.

Two equivalent formulations are:

### Fourier formulation
\[
\boxed{
\|\mathcal F\|_{L^2_{\xi,\chi}}^2
\ll
M^{o(1)}K_t^4.
}
\tag{22}
\]

### Pair-state formulation
After expanding two copies of the C07 Hilbert-valued Sidon amplitude,
control coherent reuse of the same
\[
(S,P)\in\mathbf F_p\times\mathbf F_p^\times
\]
label across two distinct center/row-triple states.

The local fixed-label degrees are already subpower.  The remaining issue is
cross-center / cross-row coherent reuse, not one more single-fibre theorem.

The edge-concentrated branch remains separate.

No global STATUS.md or HANDOFF.md edit is made.
