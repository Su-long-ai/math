# A05 — the square-neutral quadratic Jacobi mode is paid by the physical C-bucket

**Status: PROVED for each fixed exact outer score shift.** This closes the explicit quadratic-character exceptional line in the fixed-shift \(\Delta\Tau\) operator. Aggregation over all exact outer shifts and the final \(\beta=0\) evaluation remain open.

Work in one genuine first-prime cell \((p,t)\), with \(p>3\), and use A01's modular three-code
\[
e\longmapsto (C_e,\mathcal A_e,\mathcal B_e)\in\mathbf F_p^3.
\]
Let the actual complex coefficient of a record be
\[
a_e=\lambda_e E_e,\qquad |E_e|\le1,\qquad
0\le\lambda_e\le n^{-2},
\]
and put
\[
W=\sum_{e\in\mathcal E_{p,t}}\lambda_e.
\]

A05's three-code bucket lemma gives, uniformly in \(C_0\in\mathbf F_p\),
\[
\boxed{
\#\{e\in\mathcal E_{p,t}:C_e=C_0\}
\ll M^\eta n.
} \tag{1}
\]
Indeed, fix \(x\in A\). Injectivity of \(P(A)\bmod p\) gives at most one residue for the other outer endpoint \(w\) in
\[
P(x)+P(w)\equiv C_0\pmod p.
\]
The physical interval contributes only \(M^{o(1)}\) lifts because \(M/p=n^{o(1)}\). There are \(n\) choices of \(x\). Once the outer pair is fixed, the exact scalar level \(t\) fixes the inner cubic pair sum, which has \(M^{o(1)}\) representations by the binary same-sign divisor bound. This is precisely the fixed-\(C\) estimate already recorded in A05's three-code rainbow note.

## 1. Exact form of the exceptional Jacobi block

For a multiplicative character \(\chi\), the fixed-square-shift operator has kernel
\[
\chi(a)\chi(b),\qquad a+b=s.
\]
The only large model eigenvalue occurs for
\[
\chi=\chi_2,\qquad s=0,\qquad r=q.
\]
Here \(\chi_2\) is the quadratic character. On the exceptional line \(b=-a\), \(a\ne0\),
\[
\chi_2(a)\chi_2(b)
=\chi_2(a)\chi_2(-a)
=\chi_2(-1).
\]
The kernel is therefore a constant phase, not an oscillatory character.

By A02's natural-coordinate identity,
\[
a+b=3\,\Delta\Tau\pmod p.
\]
Thus the exceptional block is exactly the physical relation
\[
\boxed{\Delta\Tau\equiv0\pmod p,\qquad
\Delta\mathcal A+\Delta\mathcal B=0.} \tag{2}
\]
The zero case \(a=b=0\) contributes zero because the multiplicative character is extended by zero at zero.

## 2. Bucket the physical coefficients by the invariant sum

For a subfamily \(\mathcal E_i\subseteq\mathcal E_{p,t}\), define its positive bucket mass
\[
\mu_i(C,S)
=
\sum_{\substack{e\in\mathcal E_i\\
C_e=C,\ \mathcal A_e+\mathcal B_e=S}}
|a_e|.
\]
Since a \((C,S)\)-bucket is contained in a fixed-\(C\) bucket, (1) and \(|a_e|\le n^{-2}\) give
\[
\boxed{
\max_{C,S}\mu_i(C,S)\ll M^\eta n^{-1}.
} \tag{3}
\]
Also
\[
\sum_{C,S}\mu_i(C,S)\le W. \tag{4}
\]

Fix one **exact integer** outer score shift \(\tau_0\). Any pair of records with
\[
C_{e_1}-C_{e_0}=\tau_0\pmod p,\qquad
\Delta\Tau(e_0,e_1)=0\pmod p
\]
has
\[
C_{e_1}=C_{e_0}+\bar\tau_0,\qquad
\mathcal A_{e_1}+\mathcal B_{e_1}
=\mathcal A_{e_0}+\mathcal B_{e_0}.
\]
Consequently, even after dropping every other restriction (including the exact value of \(\Delta\Tau\), the affine center, and all resultant marks), the total absolute pair mass is at most
\[
\begin{aligned}
\sum_{C,S}
\mu_0(C,S)\mu_1(C+\bar\tau_0,S)
&\le
\left(\max_{C,S}\mu_0(C,S)\right)
\sum_{C,S}\mu_1(C+\bar\tau_0,S)\\
&\ll M^\eta n^{-1}W.
\end{aligned}
\]
The shift \(C\mapsto C+\bar\tau_0\) is a permutation of \(\mathbf F_p\), so the last sum is at most \(W\).

We have proved the uniform bound
\[
\boxed{
\left|\mathrm{Exc}_{p,t,\tau_0}(\chi_2)\right|
\ll M^\eta\,\frac{W_p(t)}n.
} \tag{5}
\]

Crucially, (5) already sums over **all exact integer values**
\[
\Delta\Tau\in p\mathbf Z
\]
at once. It does not pay a factor for the number of multiples of \(p\), and it does not require fixing an affine center.

## 3. Comparison with the nonexceptional square-root bound

A02/A05's Jacobi operator gives, for each fixed exact pair
\[
(\Delta C,\Delta\Tau)=(\tau_0,z_0)
\]
outside the exceptional quadratic line,
\[
|C_{p,t,\tau_0,z_0}(\chi)|
\ll M^\eta\frac{\sqrt p}{n^2}W_p(t)
=n^{-1+o(1)}W_p(t).
\]
Since \(p=n^{2+o(1)}\), (5) has exactly the same target scale.

Thus the exceptional quadratic character no longer creates a local one-power loss. The full fixed-exact-\(\Delta C\) contribution from all \(p\mid\Delta\Tau\) is paid by the physical C-bucket sparsity.

This is a **physical weighted estimate**, not a claim that the unweighted model operator has small norm: its exceptional eigenvalue is still \(p-1\). The improvement comes from the fact that an actual fixed-\(C\) bucket contains only \(M^{o(1)}n\) records, not \(p\) code points.

## 4. What is now genuinely open

The local fixed-shift picture is now uniform:

- if \(p\nmid\Delta\Tau\), use the \(\sqrt p\) Jacobi bound;
- if \(p\mid\Delta\Tau\) and \(\chi=\chi_2\), use (5);
- all other character blocks already have square-root norm.

The remaining issue is **aggregation over many exact outer shifts**
\[
\tau_0=\Delta C_{\mathbf Z}
\]
without taking absolute values term by term. A02's hybrid exact-shift / modular energy reaches the correct total \(n^{-2}\) squared scale, but its \(L^2(d\beta)\) estimate does not by itself control the physical \(\beta=0\) evaluation.

The next target is therefore no longer the exceptional quadratic mode. It is the transfer of A02's hybrid exact-shift energy to \(\beta=0\), using the exact affine-center fibre (at most 24 continuations after fixing the source, \(\Delta\Sigma,\Delta\Tau,\Theta_{\mathbf Q}\)) or a genuinely non-cocyclic cofactor/center phase.

## References within A05/A02

- A05: a05-deltatau-jacobi-operator.md
- A05: a05-a01-three-code-rainbow.md
- A05: a05-affine-center-degree-six-fibre.md
- A02: a02-hybrid-exact-shift-modular-energy.md
- A02: a02-fixed-exact-shift-centered-linear-fibre.md
