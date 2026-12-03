# C02 correction — the two-potential Paley factorization is exact per mode, but does not close the mode square-sum

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTION to \`c02-native-two-potential-paley-factorization.md\`. The fixed-\((\gamma,\chi)\) factorization is valid; its claimed global implication was too strong. Scalar eighth remains OPEN.

The preceding checkpoint
\[
\texttt{c02-native-two-potential-paley-factorization.md}
\]
proved a useful exact factorization of the genuine A03 nonprincipal kernel.
After checking it against C01's exact scalar normalization and the native
quartic difference-state rewrite, the correct conclusion is:

\[
\boxed{
\text{the factorization gives a uniform }O(n^{-1+o(1)})
\text{ bound for one normalized }(\gamma,\chi)\text{ amplitude,}
}
\]
but
\[
\boxed{
\text{it does not by itself bound the full }
\ell^2_{\gamma,\chi}\text{ square-sum.}
}
\]

The missing operation is not endpoint deletion.  It is the same
vertex-to-difference/autocorrelation synthesis already isolated by C01.

---

## 1. Exact scalar normalization

C01 proves that A01's genuine three-code measure
\[
f(C,A,B)\ge0
\]
has nonprincipal block
\[
\boxed{
\mathcal Q_{\rm np}
=
\frac1{p(p-1)}
\sum_{\gamma}
\sum_{\chi\ne1}
\left|
\sum_{q,q'}
f_qf_{q'}
e_p(-\gamma\Delta C)
\chi(\Delta A\,\Delta B)
\right|^2.
}
\tag{1}
\]

Equivalently define the **normalized fixed-mode amplitude**
\[
\boxed{
Z_{\gamma,\chi}
=
\frac1{\sqrt{p(p-1)}}
\sum_{q,q'}
f_qf_{q'}
e_p(-\gamma\Delta C)
\chi(\Delta A\,\Delta B).
}
\tag{2}
\]
Then
\[
\boxed{
\mathcal Q_{\rm np}
=
\sum_{\gamma,\chi\ne1}
|Z_{\gamma,\chi}|^2.
}
\tag{3}
\]

This is the normalization that must be compared with the preceding
factorization.

---

## 2. The fixed-mode Paley factorization is correct

Let physical exact-\(t\) records carry the genuine positive atom
\[
b_r=\frac1{n^2N_{g(r)}}.
\]
Aggregating these atoms by the three-code gives the measure \(f\).

For a fixed additive frequency \(\gamma\), define
\[
y_\gamma(a,b)
=
\sum_{\substack{r:\\A(r)=a,\ B(r)=b}}
b_r\,e_p(-\gamma C(r)).
\tag{4}
\]

Then (2) is exactly
\[
\boxed{
Z_{\gamma,\chi}
=
\langle y_\gamma,K_\chi y_\gamma\rangle,
}
\tag{5}
\]
where
\[
K_\chi((a,b),(a',b'))
=
\frac{\chi(a'-a)\chi(b'-b)}
{\sqrt{p(p-1)}}.
\tag{6}
\]

For \(\chi\ne1\), the one-dimensional Paley difference matrix has norm
\(\sqrt p\), hence
\[
\boxed{
\|K_\chi\|
=
\sqrt{\frac p{p-1}}
=
O(1).
}
\tag{7}
\]

The record-to-\((A,B)\) analysis map from the preceding checkpoint also
remains valid.  At fixed nonzero exact \(t\),
\[
\max_{a,b}
\sum_{\substack{r:\\A(r)=a,\ B(r)=b}}b_r
\le n^{-1+o(1)}.
\tag{8}
\]
Therefore
\[
\boxed{
|Z_{\gamma,\chi}|
\le n^{-1+o(1)}
}
\tag{9}
\]
uniformly in every genuine nonprincipal \(\chi\) and every \(\gamma\).

So the local operator theorem itself survives the audit.

---

## 3. Why (9) is not the global target

There are
\[
p(p-2)=n^{4+o(1)}
\]
possible \((\gamma,\chi\ne1)\) modes at the critical scale
\[
p=n^{2+o(1)}.
\]

Equation (3) is a **sum** of their squared amplitudes.  A uniform bound
\[
|Z_{\gamma,\chi}|\le n^{-1+o(1)}
\]
therefore cannot simply be summed.

The fixed-mode estimate is not accompanied by an independent factor
\[
1/[p(p-1)]
\]
after (2): that normalization has already been absorbed into the definition
of \(Z_{\gamma,\chi}\).

This is the exact normalization point missed by the stronger wording in the
preceding checkpoint.

---

## 4. The mode square-sum is the native autocorrelation problem

C01 writes
\[
b_{\rm diff}(c,a,b)
=
\sum_{C,A,B}
f(C,A,B)
f(C-c,A-a,B-b)
\tag{10}
\]
and proves
\[
\widehat b_{\rm diff}(\gamma,r,s)
=
|\widehat f(\gamma,r,s)|^2.
\tag{11}
\]

The same nonprincipal block (3) is the dual-hyperbola quadratic form in this
autocorrelation.

Thus passing from
\[
f
\]
to the complete family
\[
\{Z_{\gamma,\chi}\}_{\gamma,\chi}
\]
contains the first non-isometric operation
\[
\boxed{
f\longmapsto f*\widetilde f.
}
\tag{12}
\]

The fixed-mode Paley norm controls what happens **after one mode is fixed**.
It does not control the total energy created by (12).

Equivalently, the physical record-to-difference map copies one record into
all code differences before the character/hyperbola operator is applied.

That copy cost is exactly the critical-book / coherence inverse studied by
C01/C02.

---

## 5. Relation to C01's genuine native forward Bessel theorem

C01 independently proves the correct averaged one-sided statement:
\[
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\sum_q b_q
\left\|
\sum_d
b_d e_p(-\gamma(C_d-C_q))
\chi(W(q,d))h_{q,d}
\right\|^2
\le
n^{-1+o(1)}
\sum_{q,d}b_qb_d\|h_{q,d}\|^2.
\tag{13}
\]

This theorem legitimately pays **one** factor \(n^{-1}\) against all target
replication.

The remaining source synthesis cannot be paid by reusing the same
\((\gamma,\chi)\) family symmetrically.  Doing so would amount to treating
the two sides of (12) as independent transforms, which they are not.

The fixed-mode factorization (5) is fully consistent with (13): it describes
the middle operator once a mode is fixed, while (13) describes the only
currently justified global square-function gain.

---

## 6. Correct use of the fixed-mode theorem

The theorem (9) is still useful in two ways.

### A. Equality/stability analysis

Any near-extremizer for the global square-sum must use many modes or create
large autocorrelation before the fixed-mode contraction.  It cannot hide a
further power loss inside one \((A,B)\)-Paley kernel.

Thus the local middle kernel is no longer a bottleneck.

### B. Coherence-book localization

C01's ratio-of-sums argument can localize a **synthesis ratio** to one
\((\gamma_*,\chi_*)\).  On that selected mode, (5)--(9) give the correct
absolute operator geometry.

What remains is to connect the large ratio to an absolute lower bound strong
enough to contradict (9), or equivalently to show that a near-saturated
autocorrelation necessarily produces one mode above the cap.

No such implication is currently proved.

---

## 7. Updated frontier

The corrected chain is

\[
\boxed{
f
\ \xrightarrow{\text{autocorrelation}}\ 
b_{\rm diff}
\ \xrightarrow{\text{native }(\gamma,\chi)}
\ Z_{\gamma,\chi}
}
\]
with:

- fixed-mode middle operator: **closed** at \(O(n^{-1+o(1)})\);
- one-sided full-mode forward Bessel: **closed** at one \(n^{-1}\) gain;
- full source-side/autocorrelation synthesis: **open**.

Therefore the highest-value successor is not another \((A,B)\) fibre or
Paley norm.

It is a stability/inverse theorem for the first arrow
\[
f\mapsto f*\widetilde f
\]
on the actual physical three-code measure, using the newest fixed
\((\gamma_*,\chi_*)\) row-coherence book or C08's low-doubling three-code
carrier.

This also aligns with the critical Sidon sharpness checkpoint: generic
bounded-degree label geometry cannot by itself pay this autocorrelation
energy.

No global STATUS/HANDOFF edit is made.
