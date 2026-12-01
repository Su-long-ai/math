# A02 × A01 — Mellin bridge from physical centered residues to dual hyperbolas

**Status: PROVED harmonic interface.**

The previous A02 checkpoint bounds physical centered-residue incidences

\[
(\Delta A)(\Delta B)=c
\]

inside one genuine first-prime color.  A01's current signed obstruction is the
apparently different concentration of Fourier mass on **dual hyperbolas**

\[
rs=\kappa.
\]

They are exactly Mellin dual to one another.

This note records the precise identity and combines it with the weighted
translated-hyperbola incidence bound.

## 1. Complex weighted physical correlation

Let \(p\) be an odd prime and let

\[
f:\mathbf F_p^2\to\mathbf C.
\]

Put

\[
m=\sum_{z\in\mathbf F_p^2}|f(z)|.
\]

Assume the absolute coordinate buckets satisfy

\[
\max_a\sum_b |f(a,b)|\le L,
\qquad
\max_b\sum_a |f(a,b)|\le L.
\tag{1}
\]

For \(c\in\mathbf F_p^\times\), define the signed translated-hyperbola
correlation

\[
N_c(f)
=
\sum_{\substack{z=(a,b),\,z'=(a',b')\\
(a'-a)(b'-b)=c}}
f(z)\overline{f(z')}.
\tag{2}
\]

By triangle inequality and the weighted incidence theorem from
\`a02-assigned-prime-hyperbola-incidence.md\`,

\[
\boxed{
|N_c(f)|
\le
\sqrt{3L}\,m^{3/2}.
}
\tag{3}
\]

Also

\[
\sum_{c\ne0}|N_c(f)|
\le m^2,
\]

hence

\[
\boxed{
\sum_{c\ne0}|N_c(f)|^2
\le
\sqrt{3L}\,m^{7/2}.
}
\tag{4}
\]

No positivity of the phases of \(f\) is used here; positivity enters only
through the absolute-weight majorant in (1).

## 2. Additive Fourier transform

Use the unnormalized transform

\[
\widehat f(r,s)
=
\sum_{a,b\in\mathbf F_p}
f(a,b)e_p(-ra-sb),
\qquad
e_p(x)=e^{2\pi i x/p}.
\tag{5}
\]

For \(c\ne0\), put

\[
K_c(r,s)
=
\sum_{u\in\mathbf F_p^\times}
e_p(-ru-sc/u).
\tag{6}
\]

The autocorrelation identity gives exactly

\[
\boxed{
N_c(f)
=
\frac1{p^2}
\sum_{r,s\in\mathbf F_p}
|\widehat f(r,s)|^2 K_c(r,s).
}
\tag{7}
\]

Thus the same physical centered-product kernel that appears in A02 is the
Kloosterman kernel already isolated by A01.

## 3. Mellin diagonalization

Let \(\chi\) be a nontrivial multiplicative character of
\(\mathbf F_p^\times\), and write

\[
G(\chi)=
\sum_{x\ne0}\chi(x)e_p(x).
\]

Then for \(r,s\ne0\),

\[
\sum_{c\ne0}\chi(c)K_c(r,s)
=
G(\chi)^2\overline{\chi(rs)}.
\tag{8}
\]

Indeed,

\[
\sum_{c\ne0}\chi(c)e_p(-sc/u)
=
G(\chi)\overline{\chi(-s/u)}
=
G(\chi)\overline{\chi(-s)}\chi(u),
\]

and the remaining \(u\)-sum is
\(G(\chi)\overline{\chi(-r)}\).

If \(r=0\) or \(s=0\), the corresponding \(K_c\) is independent of \(c\), so
its Mellin transform vanishes for nontrivial \(\chi\).

Define the physical Mellin coefficient

\[
\mathcal M_f(\chi)
=
\sum_{c\ne0}\chi(c)N_c(f).
\tag{9}
\]

Also define the dual-hyperbola Fourier mass

\[
E_\kappa(f)
=
\sum_{\substack{r,s\in\mathbf F_p^\times\\rs=\kappa}}
|\widehat f(r,s)|^2,
\qquad
\kappa\in\mathbf F_p^\times.
\tag{10}
\]

Equations (7)--(8) give the exact identity

\[
\boxed{
\mathcal M_f(\chi)
=
\frac{G(\chi)^2}{p^2}
\sum_{\kappa\ne0}
E_\kappa(f)\overline{\chi(\kappa)}.
}
\tag{11}
\]

Since \(|G(\chi)|=\sqrt p\),

\[
\boxed{
\left|
\sum_{\kappa\ne0}
E_\kappa(f)\overline{\chi(\kappa)}
\right|
=
p\,|\mathcal M_f(\chi)|.
}
\tag{12}
\]

This is the exact A02-to-A01 bridge: physical centered-product residues and
dual-hyperbola spectral concentration are multiplicative Fourier transforms
of one another.

## 4. Dual-hyperbola variance bound

Let

\[
\overline E
=
\frac1{p-1}\sum_{\kappa\ne0}E_\kappa(f).
\]

Multiplicative Plancherel in \(\kappa\), followed by (12), gives

\[
\begin{aligned}
(p-1)\sum_{\kappa\ne0}|E_\kappa-\overline E|^2
&=
\sum_{\chi\ne1}
\left|
\sum_{\kappa\ne0}E_\kappa\overline{\chi(\kappa)}
\right|^2\\
&=
p^2\sum_{\chi\ne1}|\mathcal M_f(\chi)|^2.
\end{aligned}
\tag{13}
\]

A second multiplicative Plancherel, now in the physical variable \(c\), yields

\[
\sum_{\chi}|\mathcal M_f(\chi)|^2
=
(p-1)\sum_{c\ne0}|N_c(f)|^2.
\tag{14}
\]

Therefore

\[
\boxed{
\sum_{\kappa\ne0}|E_\kappa(f)-\overline E|^2
\le
p^2\sum_{c\ne0}|N_c(f)|^2.
}
\tag{15}
\]

Insert (4):

\[
\boxed{
\sum_{\kappa\ne0}|E_\kappa(f)-\overline E|^2
\le
p^2\sqrt{3L}\,m^{7/2}.
}
\tag{16}
\]

This is a direct \(L^2\) anti-concentration theorem on the exact dual
hyperbolas \(rs=\kappa\).

## 5. Normalized first-prime corollary

A01's genuine conditional weights have positive base atoms of size at most

\[
n^{-2}
\]

before the true complex phases are attached.

A02's feature-bucket theorem says that one \(A\)- or \(B\)-residue bucket has
at most

\[
M^\eta n
\]

actual records at fixed \((p,t)\).  Therefore the **absolute weighted** bucket
bound is

\[
\boxed{
L_{\rm wt}\ll M^\eta n^{-1}.
}
\tag{17}
\]

For any complex pushforward \(f\) using these same atoms and arbitrary unit
phases, if

\[
m=\|f\|_1,
\]

then

\[
|N_c(f)|
\ll
M^{\eta/2}n^{-1/2}m^{3/2},
\tag{18}
\]

\[
\sum_{c\ne0}|N_c(f)|^2
\ll
M^{\eta/2}n^{-1/2}m^{7/2},
\tag{19}
\]

and

\[
\boxed{
\sum_{\kappa\ne0}|E_\kappa(f)-\overline E|^2
\ll
p^2 M^{\eta/2}n^{-1/2}m^{7/2}.
}
\tag{20}
\]

The bound is stable under arbitrary phases because only \(|f|\) enters the
incidence majorant.

## 6. Interface with A01's current target

A01's current highest-value successor is precisely to control concentration of
the row-factorized first-prime Fourier transform on

\[
rs=\kappa.
\]

Equation (20) supplies a ready-made positive-envelope variance estimate for
that obstruction.  In particular, the dual hyperbolas cannot be treated as an
unstructured exceptional family: their aggregate deviation from uniform
Fourier mass is controlled by the same physical \(W_\square\)-incidence
quantity that A02 has just bounded.

What is **not** yet proved is that (20), by itself, beats the complete signed
A01 exponent ledger after the additional conserved score coordinate and row
normalization are inserted.  The remaining job is now quantitative:

1. insert A01's actual row-factorized \(f_p(\gamma,A,B)\) into (20) for each
   conserved score/Fourier slice;
2. sum the resulting variance over the first-prime colors and score slices;
3. compare with the super-fifth same-\((p,t)\) lower bound.

If this still misses, the exact remaining exponent deficit is a
one-dimensional signed score-slice loss, not an unexplained dual-hyperbola
geometry.
