# C02 checkpoint 37 — nonzero-level B09 phase has the same voltage-ratio spectral structure

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact nonzero-level correction and uniform extension of checkpoints 33--36. Scalar eighth remains open.

## Scope correction

Checkpoints 33--36 first wrote the Jacobi phase in the native
\(p\mid t\) form
\[
\lambda=\alpha-\alpha^{-1}.
\]

That is the \(\delta=0\) specialization.  It must **not** be substituted
unchanged into a B09/A04 transition whose exact level has nonzero residue
\[
\delta=t\bmod p.
\]

The correct general identity is
\[
\boxed{
\lambda_\delta
=
\left(1-\frac{\delta}{g}\right)\alpha
-\alpha^{-1},
}
\tag{1}
\]
where
\[
g\equiv P(x)-P(y)\pmod p
\]
is the original p-unit score row and
\[
\alpha=\frac j{j'}
\]
is the ratio of the two p-unit chord gaps.

This checkpoint proves that the correction preserves all of the useful
spectral structure:

- \(\lambda_\delta\) is still a rational function of the B04 voltage
  coordinate
  \[
  c=\frac{j'}{j-j'}=\frac1{\alpha-1};
  \]
- for fixed
  \[
  q:=\delta/g,
  \]
  the joint Jacobi/voltage kernel is still multiplicative convolution in
  the gap ratio;
- every nontrivial-character Mellin eigenvalue is \(O(\sqrt p)\), uniformly
  in \(q\);
- the all-\((\chi,\xi)\) double-Plancherel bound of checkpoint 36 is
  unchanged, because voltage Fourier orthogonality diagonalizes the ratio
  before the phase is summed.

Therefore checkpoints 35--36 remain valid on the **actual nonzero-level
B09 phase slices** after replacing the zero-level phase by (1).

## 1. Exact general light-cone identity

For one physical four-root record, write the two ordered chord gaps and
cofactors as
\[
j=x-y,\qquad
j'=z-w,
\]
\[
P(x)-P(y)=jq,\qquad
P(z)-P(w)=j'q'.
\]
Put
\[
t=jq-j'q',
\qquad
\Omega=jq'-j'q.
\]

The exact integer identity from the main cofactor bridge is
\[
\boxed{
jq(j^2-j'^2)-jj'\Omega=j^2t.
}
\tag{2}
\]

Reduce modulo \(p\).  Let
\[
g\equiv jq\pmod p,
\qquad
\delta\equiv t\pmod p.
\]
On the cleaned p-unit chart
\[
p\nmid gjj',
\]
divide (2) by
\[
gjj'.
\]
With
\[
\alpha=jj'^{-1},
\]
one obtains
\[
\alpha-\alpha^{-1}-\frac{\Omega}{g}
=
\alpha\frac{\delta}{g}.
\]
Hence
\[
\boxed{
\frac{\Omega}{g}
=
\left(1-\frac{\delta}{g}\right)\alpha-\alpha^{-1}.
}
\tag{3}
\]

This is exactly B09's nonzero-level phase formula.

For
\[
\delta=0
\]
it reduces to the native A01 phase used in checkpoint 33.

## 2. Voltage coordinate

Let
\[
h=j-j'
\]
and
\[
c=\frac{j'}h.
\]
Then
\[
\alpha=\frac j{j'}
=
\frac{c+1}{c},
\qquad
c=\frac1{\alpha-1}.
\tag{4}
\]

Put
\[
q=\frac{\delta}{g}\in\mathbf F_p.
\tag{5}
\]
Substitute (4) into (3):
\[
\begin{aligned}
\lambda_q(c)
&:=
(1-q)\frac{c+1}{c}
-
\frac{c}{c+1}\\
&=
\boxed{
\frac{
-qc^2+2(1-q)c+(1-q)
}{
c(c+1)
}.
}
\end{aligned}
\tag{6}
\]

Thus every B09 modular-level slice has a fixed rational phase curve
\[
\boxed{
\lambda_q(c)
=
\frac{N_q(c)}{c(c+1)},
\qquad
N_q(c)
=
-qc^2+2(1-q)c+(1-q).
}
\tag{7}
\]

At
\[
q=0,
\]
\[
N_0(c)=2c+1,
\]
recovering checkpoint 33.

## 3. Uniform nondegeneracy in q

The numerator discriminant is
\[
\boxed{
\operatorname{disc}(N_q)=4(1-q).
}
\tag{8}
\]

### q != 1

For
\[
q\ne1,
\]
the numerator is square-free whenever it is genuinely quadratic; the
\(q=0\) degree-one case is already clean.

Moreover,
\[
N_q(-1)=-1,
\tag{9}
\]
so the pole at
\[
c=-1
\]
never cancels.

Hence \(\lambda_q(c)\) has a simple pole at \(c=-1\).

### q = 1

Now
\[
N_1(c)=-c^2
\]
and one factor \(c\) cancels:
\[
\boxed{
\lambda_1(c)
=
-\frac c{c+1}.
}
\tag{10}
\]
This still has a simple pole at
\[
c=-1
\]
and a simple zero at
\[
c=0.
\]

Therefore, for **every**
\[
q\in\mathbf F_p,
\]
the rational function
\[
\lambda_q(c)
\]
has a divisor containing a coefficient \(\pm1\).

Consequently
\[
\boxed{
\lambda_q(c)
\text{ is not a }d\text{-th power in }
\overline{\mathbf F}_p(c)
\quad
(d>1)
}
\tag{11}
\]
uniformly in \(q\).

## 4. Phase-zero fibres stay bounded

In the ratio variable,
\[
\lambda_q(\alpha)
=
(1-q)\alpha-\alpha^{-1}.
\]
The equation
\[
\lambda_q(\alpha)=0
\]
is
\[
\boxed{
(1-q)\alpha^2=1.
}
\tag{12}
\]

Thus:
- for \(q=1\), there are no phase-zero p-unit ratios;
- for \(q\ne1\), there are at most two.

So the phase-zero deletion remains an absolute-size ratio menu on every
nonzero-level slice.

## 5. Uniform weighted convolution operator

Fix:
- \(q\in\mathbf F_p\);
- a nontrivial multiplicative character \(\chi\);
- a voltage Fourier frequency \(\xi\in\mathbf F_p\).

On
\[
G=\mathbf F_p^\times
\]
define
\[
\boxed{
\kappa_{\chi,\xi,q}(\alpha)
=
1_{\alpha\ne1}\,
\chi\!\left((1-q)\alpha-\alpha^{-1}\right)
e_p\!\left(\frac{\xi}{\alpha-1}\right).
}
\tag{13}
\]

This depends only on the gap ratio \(\alpha\), so it defines a multiplicative
convolution operator
\[
(T_{\chi,\xi,q}f)(j)
=
\sum_{r\in G}
\kappa_{\chi,\xi,q}(j/r)f(r).
\tag{14}
\]

The multiplicative characters
\[
\eta\in\widehat G
\]
diagonalize it.

After
\[
c=\frac1{\alpha-1},
\]
one Mellin eigenvalue is a mixed character sum built from
\[
N_q(c),\qquad c,\qquad c+1,
\]
and the additive phase
\[
e_p(\xi c).
\]

For
\[
q\ne1,
\]
the square-free multiplicative divisor has total degree at most four.
For
\[
q=1,
\]
(10) reduces it to two linear factors.

The uniform Fu--Wan/Weil bound therefore gives
\[
\boxed{
\|T_{\chi,\xi,q}\|_{2\to2}
\ll\sqrt p
}
\tag{15}
\]
with an absolute constant, uniformly in
\[
q,\chi\ne1,\xi.
\]

One may take a harmless fixed constant such as \(4\) in the nonzero additive
frequency case from the degree count.  The zero-frequency pure
multiplicative case follows from (11).

Thus checkpoint 34 extends from \(q=0\) to every genuine B09 level.

## 6. Double Plancherel is unchanged

For arbitrary gap vectors \(a,b\), define
\[
C_{a,b}(\alpha)
=
\sum_r a_{\alpha r}\overline{b_r}.
\tag{16}
\]
Set
\[
B_{\chi,\xi,q}(a,b)
=
\sum_{\alpha\ne1}
C_{a,b}(\alpha)
\chi(\lambda_q(\alpha))
e_p\!\left(\frac{\xi}{\alpha-1}\right).
\tag{17}
\]

Sum first over
\[
\xi.
\]
As in checkpoint 35, the map
\[
\alpha\mapsto(\alpha-1)^{-1}
\]
is injective, so
\[
\boxed{
\sum_\xi
|B_{\chi,\xi,q}|^2
=
p
\sum_{\alpha\ne1}
|C_{a,b}(\alpha)|^2
|\chi(\lambda_q(\alpha))|^2.
}
\tag{18}
\]

Now sum over all multiplicative characters.  Every nonzero phase contributes
\[
p-1,
\]
and the phase-zero ratio set has size at most two by (12).  Hence
\[
\boxed{
\sum_{\chi,\xi}
|B_{\chi,\xi,q}|^2
=
p(p-1)
\sum_{\substack{\alpha\ne1\\
\lambda_q(\alpha)\ne0}}
|C_{a,b}(\alpha)|^2.
}
\tag{19}
\]

Therefore, with the exact voltage-delta normalization and normalized
character coordinate,
\[
\widetilde B_{\chi,\xi,q}
=
\frac{B_{\chi,\xi,q}}{p\sqrt{p-1}},
\]
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi,q}|^2
\le
\frac1p
\sum_\alpha|C_{a,b}(\alpha)|^2.
}
\tag{20}
\]

By multiplicative Young,
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi,q}|^2
\le
\frac{\min(S_a,S_b)}p
\|a\|_2^2\|b\|_2^2.
}
\tag{21}
\]

This is exactly checkpoint 36's theorem, now uniform in the actual B09
normalized modular level
\[
q=\delta/g.
\]

## 7. Physical row consequence

Inside one original row \(g\),
\[
S_a,S_b\le N_g,
\]
and fixed \((g,j)\) physical multiplicity is \(M^{o(1)}\).  Hence the
row-normalized all-mode estimate is
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi,\delta/g}^{(g)}|^2
\ll
M^{o(1)}
\frac{N_g}{p}.
}
\tag{22}
\]

At the critical scale,
\[
N_g\le n,\qquad
p=n^{2+o(1)},
\]
so
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi,\delta/g}^{(g)}|^2
\le
n^{-1+o(1)}.
}
\tag{23}
\]

Thus the local all-mode saving applies directly to the **crossed nonzero B09
phase line**, not only the native \(\delta=0\) record.

## 8. Precise correction to checkpoints 33--36

Read the earlier checkpoints as follows:

- their \(\lambda=\alpha-\alpha^{-1}\) formulas are the
  \[
  \delta=0
  \]
  specialization;
- checkpoint 33's claim that an arbitrary multilevel minimal-valuation edge
  can always use that zero-level phase formula was too broad;
- for an edge with modular level \(\delta\), use instead
  \[
  \lambda_{\delta/g}
  \]
  from (3)--(7);
- after this replacement, the convolution, fixed-mode Weil bound,
  voltage-frequency Parseval, and double-Plancherel estimates all remain
  valid uniformly.

No result depending only on the ratio/voltage Parseval exponent is lost.

## 9. Updated highest-value successor

The local phase/voltage theorem now matches B09's actual nonzero-level
geometry.

The remaining missing step is genuinely global:

> insert (22) into the paired B09/A01 covariance while keeping the two
> different original rows and their exact
> \[
> 1/(N_gN_h)
> \]
> weights, and identify whether the surrounding B09 paired-phase character
> index is the same normalized \(\chi\) appearing in (19), or a diagonal
> coupling
> \[
> \chi(\lambda_+)\overline{\chi(\mu_+)}
> \]
> that requires a two-edge version of the ratio convolution.

The latest C01 audit says the actual B09 kernel uses one diagonal character
across the two paired phases, not two independent character averages.
Therefore the next sharp C02 target is a **paired two-edge double-Plancherel
theorem with one shared character**, retaining both row populations.

No scalar-eighth closure is claimed.
