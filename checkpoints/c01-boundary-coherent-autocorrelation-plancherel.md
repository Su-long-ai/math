# C01 checkpoint — boundary-coherent autocorrelations do not lose the boundary factor

**Status: PROVED exact finite-group inequality / correction to the cross-boundary audit. Scalar eighth remains OPEN.**

Let
\[
G=\mathbf F_p\times\mathbf F_p^\times
\]
with the physical two-port walk label
\[
\ell=(Z,Q).
\]
For each ordered physical graph boundary
\[
\beta=(a,b),
\]
let
\[
\mu_\beta:G\to\mathbf R_{\ge0}
\]
be the genuine center-synthesized two-port walk measure from C02/C07, with
\[
P_\beta=\|\mu_\beta\|_1,
\qquad
P=\sum_\beta P_\beta,
\qquad
C_{\rm syn}=\sum_\beta\|\mu_\beta\|_2^2.
\]

Define the physical relative-label distribution
\[
\rho_\beta=\mu_\beta*\widetilde\mu_\beta,
\qquad
\widetilde\mu(Z,Q)=\mu(-Z,Q^{-1}),
\]
so that
\[
\rho_\beta(H,\nu)
=
\sum_{Z,Q}
\mu_\beta(Z,Q)
\mu_\beta(Z-H,Q\nu^{-1}).
\]

C01's previous normalization audit correctly observed that the C08 collision is boundary-coherent:
\[
E_{\rm C08}
=
\sum_{g\in G}
\left(\sum_\beta\rho_\beta(g)\right)^2,
\]
not merely
\[
E_{\rm bdry}
=
\sum_{\beta,g}\rho_\beta(g)^2.
\]

The previous audit then used crude Cauchy in the boundary index and allowed an
\(n^2\asymp p\) loss.  That loss is unnecessary.

The reason is that every \(\rho_\beta\) is an **autocorrelation**.  Its Fourier transform is nonnegative:
\[
\widehat{\rho_\beta}(\gamma)
=
|\widehat{\mu_\beta}(\gamma)|^2.
\]

The exact global inequality is
\[
\boxed{
E_{\rm C08}
\le
\left(\sum_\beta P_\beta^2\right)
C_{\rm syn}
\le
P^2 C_{\rm syn}.
}
\]

Hence C07's already-proved edge-uniform estimate
\[
C_{\rm syn}
\ll
M^{o(1)}K_tP,
\qquad
K_t/P\le n^{-2+\varepsilon+o(1)}
\]
does survive the sum over all ordered boundaries:
\[
\boxed{
E_{\rm C08}
\ll
n^{-2+\varepsilon+o(1)}P^4.
}
\]

No aggregate-center HBL theorem, extra voltage projector, second character, or
boundary direct-sum map is needed for this particular placement step.

---

## 1. Exact Fourier identity

Use the unnormalized Fourier transform on the finite abelian group \(G\):
\[
\widehat f(\gamma)=\sum_{x\in G}f(x)\overline{\gamma(x)}.
\]
Plancherel is
\[
\|f\|_2^2
=
\frac1{|G|}
\sum_{\gamma\in\widehat G}|\widehat f(\gamma)|^2.
\]

Since
\[
\rho_\beta=\mu_\beta*\widetilde\mu_\beta,
\]
we have
\[
\widehat{\rho_\beta}(\gamma)
=
|\widehat{\mu_\beta}(\gamma)|^2.
\]

Therefore
\[
\begin{aligned}
E_{\rm C08}
&=
\left\|
\sum_\beta\rho_\beta
\right\|_2^2\\
&=
\frac1{|G|}
\sum_\gamma
\left(
\sum_\beta
|\widehat{\mu_\beta}(\gamma)|^2
\right)^2.
\end{aligned}
\tag{1}
\]

Put
\[
S_\gamma
=
\sum_\beta
|\widehat{\mu_\beta}(\gamma)|^2.
\]

Because \(\mu_\beta\ge0\),
\[
|\widehat{\mu_\beta}(\gamma)|
\le
\|\mu_\beta\|_1
=
P_\beta.
\]
Hence
\[
\boxed{
S_\gamma
\le
\Theta_\beta
:=
\sum_\beta P_\beta^2
}
\tag{2}
\]
for every character \(\gamma\).

Using (2) in (1),
\[
E_{\rm C08}
\le
\Theta_\beta
\frac1{|G|}
\sum_\gamma S_\gamma.
\tag{3}
\]

Now
\[
\frac1{|G|}
\sum_\gamma S_\gamma
=
\sum_\beta
\frac1{|G|}
\sum_\gamma
|\widehat{\mu_\beta}(\gamma)|^2
=
\sum_\beta
\|\mu_\beta\|_2^2
=
C_{\rm syn}.
\tag{4}
\]

Combining (3)--(4),
\[
\boxed{
E_{\rm C08}
\le
\Theta_\beta C_{\rm syn}.
}
\tag{5}
\]

Finally
\[
\Theta_\beta
=
\sum_\beta P_\beta^2
\le
\left(\sum_\beta P_\beta\right)^2
=
P^2,
\]
which gives
\[
\boxed{
E_{\rm C08}
\le
P^2C_{\rm syn}.
}
\tag{6}
\]

---

## 2. Why crude boundary Cauchy is the wrong estimate

The previous audit used
\[
\left(\sum_\beta \rho_\beta(g)\right)^2
\le
N_\beta
\sum_\beta \rho_\beta(g)^2
\]
with
\[
N_\beta\le n^2.
\]
This is valid but discards the special positive-definite structure of
autocorrelations.

Equation (1) shows the exact coherent boundary sum is not an arbitrary family
of vectors.  In Fourier variables each boundary contributes the nonnegative
quantity
\[
|\widehat{\mu_\beta}(\gamma)|^2,
\]
and the total spectral load at one character is bounded by the physical
boundary mass square \(\Theta_\beta\), not by the raw number of boundaries.

Thus the apparent \(n^2\) boundary-copy norm is an artefact of applying
Cauchy before using autocorrelation structure.

---

## 3. Exact edge-uniform consequence

C02/C07 prove for the same physical walk measure
\[
C_{\rm syn}
\ll
M^{o(1)}K_tP.
\tag{7}
\]

On the edge-uniform branch,
\[
\frac{K_t}{P}
\le
n^{-2+\varepsilon+o(1)}.
\tag{8}
\]
Hence
\[
C_{\rm syn}
\le
n^{-2+\varepsilon+o(1)}P^2.
\tag{9}
\]

Insert (9) into (6):
\[
\boxed{
E_{\rm C08}
\le
n^{-2+\varepsilon+o(1)}P^4.
}
\tag{10}
\]

At the active first-prime scale
\[
p=n^{2+o(1)},
\]
this is exactly the physical \(p^{-1+o(1)}\) delocalization already present
in the absolute walk-label measure.  The boundary-coherent C08 collision does
not destroy it.

---

## 4. Compatibility with pairwise cleanups

If the actual C08 word family removes additional nonnegative pairwise sectors
after the walk measure is synthesized, let
\[
0\le M_g^{\rm clean}\le M_g^{\rm full}
=
\sum_\beta\rho_\beta(g)
\]
cellwise.

Then
\[
\sum_g(M_g^{\rm clean})^2
\le
\sum_g(M_g^{\rm full})^2,
\]
so (5)--(10) remain valid as an upper bound.

Thus endpoint-disjointness, repeated-root deletion, and deterministic
role/code restrictions do not invalidate the autocorrelation majorant as long
as they only delete positive physical words.

---

## 5. What this corrects

The previous C01 checkpoint
`c01-edge-uniform-boundary-coherence-normalization-audit.md`
correctly identified that
\[
E_{\rm bdry}
\ne
E_{\rm C08}.
\]

What is corrected here is only the conclusion that passing from
\(E_{\rm bdry}\) to \(E_{\rm C08}\) may cost the full number of
boundaries.

The exact autocorrelation Fourier identity proves that it does not.

The aggregate-center codegree theorem
`c01-two-independent-walk-states-aggregate-center-codegree.md`
remains valid and useful for other HBL objects and exceptional geometry, but
it is not needed to control this specific boundary sum.

---

## 6. Quantitative audit: this is a placement repair, not scalar closure

Do not infer scalar-eighth closure merely from (10).

Combining the C08 generic cell lower
\[
E_{\rm C08}
\ge
\Theta^2/[p(p-1)]
\]
with (5) gives only
\[
\Theta
\le
p(p-1)C_{\rm syn},
\]
which is not contradictory at current hard-level scales.

Thus checkpoint (10) should be read exactly as:

1. the edge-uniform \(p^{-1}\) delocalization survives boundary coherence;
2. the previously claimed boundary-replication blocker is removed;
3. any remaining exponent gap is a **genuine spectral/load gap**, not a
   boundary-index typing error.

The next target is therefore a stronger bound on the spectral load
\[
S_\gamma
=
\sum_\beta|\widehat{\mu_\beta}(\gamma)|^2
\]
than the trivial
\[
S_\gamma\le\Theta_\beta,
\]
or a separate hard-level inequality that uses the retained \(p^{-1}\)
inside the scalar covariance before the C08 second square.

No global STATUS.md or HANDOFF.md edit is made.
