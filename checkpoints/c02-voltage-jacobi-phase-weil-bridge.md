# C02 checkpoint 33 — B04 voltage coordinate and A01 Jacobi phase form a square-root-coupled rational pair

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact local dictionary and complete finite-field mixed-character kernel bound. The scalar eighth remains open.

The current C02/B04 frontier has two exact edge coordinates which have so far
been used separately:

1. B04's all-unity multilevel voltage uses the rational secant coefficient
   \[
   c=\frac r h,\qquad h=j-r;
   \]
2. A01/B09's Jacobi/cofactor phase on the same cleaned first-prime record is
   \[
   \lambda=\frac{\Omega}{g}
   \equiv \frac jr-\frac rj\pmod p
   \]
   after choosing the B04 native orientation \((r,j)=(C-D,A-B)\).

They are not independent.  On the p-unit generic chart they lie on one fixed
rational curve:
\[
\boxed{
\lambda=\Lambda(c):=\frac{2c+1}{c(c+1)}.
}
\tag{1}
\]

This checkpoint also proves that the **complete** transition kernel between
multiplicative Jacobi characters in \(\lambda\) and additive B04-voltage
frequencies in \(c\) has square-root cancellation:
\[
\boxed{
\left|
\sum_{c\in\mathbf F_p\setminus\{0,-1\}}
\chi(\Lambda(c))\,e_p(\xi c)
\right|
\ll \sqrt p
}
\tag{2}
\]
for every nontrivial multiplicative character \(\chi\) and every
\(\xi\in\mathbf F_p\).  The implied constant is absolute.  For
\(\xi\ne0\), the standard Fu--Wan/Weil mixed-character estimate gives the
explicit bound \(3\sqrt p\).

After the natural \(p^{-1}\) normalization, the complete Jacobi/voltage
cross-kernel is therefore \(O(p^{-1/2})\).  On the live first-prime scale
\(p=n^{2+o(1)}\), this is exactly \(n^{-1+o(1)}\), the missing one-power
scale in the global covariance problem.

This is a genuine new interface, but it is **not yet a closure theorem**:
arbitrary sparse physical weights cannot be replaced by the complete kernel
without a weight-preserving transform/trace argument.  Section 7 makes the
remaining step explicit.

## 1. Edge notation and the exact rational dictionary

Take one cleaned p-unit B04 edge
\[
e=(D,C,A,B)
\]
with
\[
r=C-D,\qquad j=A-B,\qquad h=j-r.
\tag{3}
\]
Assume
\[
p\nmid rjh.
\tag{4}
\]
Set the canonical slope
\[
\alpha\equiv jr^{-1}\pmod p.
\tag{5}
\]
Then
\[
\alpha\ne0,1
\]
and B04's voltage coefficient is
\[
c:=rh^{-1}
=\frac{1}{\alpha-1}.
\tag{6}
\]
Equivalently,
\[
\alpha=\frac{c+1}{c}.
\tag{7}
\]

The main integrator's exact cofactor/Jacobi bridge gives, in the same native
orientation,
\[
\lambda:=\frac{\Omega}{g}
\equiv
\alpha-\alpha^{-1}
\pmod p.
\tag{8}
\]
Substitute (7):
\[
\begin{aligned}
\lambda
&=
\frac{c+1}{c}-\frac{c}{c+1}\\
&=
\frac{(c+1)^2-c^2}{c(c+1)}\\
&=
\boxed{\frac{2c+1}{c(c+1)}}.
\end{aligned}
\tag{9}
\]

Thus
\[
\boxed{
\Lambda(c)=\frac1c+\frac1{c+1}.
}
\tag{10}
\]
The two forbidden values \(c=0,-1\) are exactly the forbidden p-divisibilities
\(r=0\) and \(j=0\).

The generic cofactor-phase cleanup \(\Omega\ne0\pmod p\) additionally removes
\[
c=-\frac12,
\tag{11}
\]
which is the antipodal slope \(\alpha=-1\).  Keeping this one value and
extending nontrivial multiplicative characters by \(\chi(0)=0\) gives the
same formulas with no separate error.

Reversing the edge orientation replaces the relevant slope by the inverse
or changes the phase by a fixed sign/conjugation, depending on the stored
B04 role convention.  All character-sum bounds below are invariant under
that finite change.

## 2. The phase map has degree two and no hidden large fibres

For prescribed \(\lambda\),
\[
\lambda c(c+1)=2c+1,
\]
so
\[
\boxed{
\lambda c^2+(\lambda-2)c-1=0.
}
\tag{12}
\]
Hence every phase value has at most two voltage-coordinate preimages.

This is the same two-to-one geometry as
\[
\alpha-\alpha^{-1}=\lambda,
\]
now written in the coordinate that appears **linearly** in the multilevel
B04 voltage.

The divisor of \(\Lambda\) on \(\mathbf P^1\) has simple zeros at
\[
c=-\frac12,\qquad c=\infty,
\]
and simple poles at
\[
c=0,\qquad c=-1.
\tag{13}
\]
Consequently \(\Lambda\) is not a \(d\)-th power in
\(\overline{\mathbf F}_p(c)\) for any \(d>1\).

That non-power condition is exactly what is needed for the multiplicative
Weil bound at zero additive frequency.

## 3. Complete mixed Jacobi/voltage kernel

Let \(p>3\), let \(\chi\) be a nontrivial multiplicative character of
\(\mathbf F_p^\times\), extended by
\[
\chi(0)=0,
\]
and let
\[
e_p(x)=e^{2\pi i x/p}.
\]

Define
\[
\boxed{
K_\chi(\xi)
=
\sum_{c\in\mathbf F_p\setminus\{0,-1\}}
\chi(\Lambda(c))e_p(\xi c).
}
\tag{14}
\]

Using (9),
\[
\chi(\Lambda(c))
=
\chi(2c+1)\,
\overline{\chi(c)}\,
\overline{\chi(c+1)}.
\tag{15}
\]

### Nonzero additive frequency

For
\[
\xi\ne0,
\]
apply the standard mixed-character Weil bound to the three linear
multiplicative factors
\[
2c+1,\qquad c,\qquad c+1
\]
and the additive polynomial
\[
\xi c.
\]
The square-free product has degree \(3\), and the additive polynomial has
degree \(1\).  The Fu--Wan degree bookkeeping gives
\[
\boxed{
|K_\chi(\xi)|\le 3\sqrt p.
}
\tag{16}
\]

A convenient reference for the general theorem is:

Lei Fu and Daqing Wan, *A Class of Incomplete Character Sums*,
The Quarterly Journal of Mathematics 65 (2014), 1195--1211,
doi:10.1093/qmath/hau012.

Only the degree-one prime-field specialization is used here.

### Zero additive frequency

For
\[
\xi=0,
\]
(14) is a pure multiplicative character sum of the fixed rational function
\(\Lambda(c)\).  By (13), \(\Lambda\) is not an
\(\operatorname{ord}(\chi)\)-th power.  The ordinary Weil bound therefore
gives
\[
\boxed{
|K_\chi(0)|\ll\sqrt p
}
\tag{17}
\]
with an absolute constant (one may again take a fixed constant such as \(3\)
for this four-point divisor).

Combining:
\[
\boxed{
\sup_{\xi\in\mathbf F_p}|K_\chi(\xi)|
\ll\sqrt p
\qquad(\chi\ne1).
}
\tag{18}
\]

## 4. Principal character and the unique constant mode

Extend the principal multiplicative character by
\[
\chi_0(0)=0.
\]
Then \(\chi_0(\Lambda(c))\) is one except at
\[
c=0,-1,-1/2.
\]

Thus
\[
K_{\chi_0}(0)=p-3.
\tag{19}
\]
For
\[
\xi\ne0,
\]
complete additive orthogonality gives
\[
\boxed{
K_{\chi_0}(\xi)
=
-\left(
1+e_p(-\xi)+e_p(-\xi/2)
\right),
}
\tag{20}
\]
so
\[
\boxed{|K_{\chi_0}(\xi)|\le3.}
\tag{21}
\]

Therefore the only macroscopic complete Jacobi/voltage mode is
\[
\boxed{(\chi,\xi)=(\chi_0,0).}
\tag{22}
\]
Every nontrivial multiplicative phase has square-root coherence with every
voltage Fourier frequency, including \(\xi=0\); the principal phase has even
stronger \(O(p^{-1})\) normalized coherence away from zero frequency.

## 5. Normalized transform and bounded multiplicative frame

Let
\[
\mathcal C=\mathbf F_p\setminus\{0,-1\}.
\]
For a function \(f:\mathcal C\to\mathbf C\), define
\[
\mathcal M_\chi(f)
=
\sum_{c\in\mathcal C}f(c)\chi(\Lambda(c)).
\tag{23}
\]

Multiplicative Plancherel in the \(\lambda\)-variable gives
\[
\begin{aligned}
\sum_{\chi}
|\mathcal M_\chi(f)|^2
&=
(p-1)
\sum_{u\in\mathbf F_p^\times}
\left|
\sum_{\substack{c\in\mathcal C\\\Lambda(c)=u}}
f(c)
\right|^2.
\end{aligned}
\tag{24}
\]
By the degree-two fibre bound (12),
\[
\boxed{
\sum_{\chi}
|\mathcal M_\chi(f)|^2
\le
2(p-1)\sum_{c\in\mathcal C}|f(c)|^2.
}
\tag{25}
\]

Thus the normalized family
\[
(p-1)^{-1/2}\chi(\Lambda(c))
\]
is a bounded frame with norm at most \(\sqrt2\).

The normalized additive Fourier vectors
\[
p^{-1/2}e_p(\xi c)
\]
form the usual orthonormal Fourier system after zero-extension from
\(\mathcal C\) to \(\mathbf F_p\).

Their complete cross-Gram coefficient is
\[
\boxed{
\mathfrak G(\chi,\xi)
=
\frac{K_\chi(\xi)}{\sqrt{p(p-1)}}.
}
\tag{26}
\]
Hence for every nontrivial \(\chi\),
\[
\boxed{
|\mathfrak G(\chi,\xi)|
\ll p^{-1/2}.
}
\tag{27}
\]

At the live critical first-prime scale
\[
p=n^{2+o(1)},
\]
this is
\[
\boxed{
|\mathfrak G(\chi,\xi)|
\ll n^{-1+o(1)}.
}
\tag{28}
\]

This is exactly the numerical power missing from the current C01/C02
row-covariance endpoint.

## 6. Compatibility with multilevel B04 voltage

For a mixed-selector B04 path/cycle, checkpoint 21 gives
\[
\mathcal V_{\rm multi}
=
\sum_e
\varepsilon_e L_e\frac{r_e}{h_e}.
\tag{29}
\]
On the p-unit chart put
\[
c_e=\frac{r_e}{h_e}.
\]

Checkpoint 30 removes the common p-adic content of the exact edge levels:
\[
L_e=p^\nu\ell_e,
\qquad
\nu=\min_e v_p(L_e).
\tag{30}
\]
At least one normalized coefficient \(\ell_e\) is a p-unit.

After division by \(p^\nu\), the modular zero-voltage constraint is
\[
\sum_e\varepsilon_e\ell_e c_e=0\pmod p.
\tag{31}
\]

If one Fourier-expands this constraint in a voltage frequency
\[
\xi\in\mathbf F_p,
\]
then a minimal-valuation edge with p-unit \(\ell_e\) contributes
\[
e_p(\xi\varepsilon_e\ell_ec_e).
\tag{32}
\]
Scaling \(\xi\) by the fixed p-unit
\[
\varepsilon_e\ell_e
\]
is a permutation of frequencies.  Therefore the complete local
Jacobi/voltage cross-kernel on that edge is still bounded by (18).

So the p-adic level variation in a multilevel record ladder does **not**
destroy the square-root phase/voltage coupling.  It only rescales the
additive frequency on any minimal-valuation edge.

## 7. Exact scope: what this does and does not pay

What is now proved:

1. the B04 voltage coefficient and the A01/B09 cofactor phase are two
   rational coordinates of the **same canonical slope**;
2. their complete finite-field transforms have square-root coherence;
3. after normalization that coherence is \(p^{-1/2}=n^{-1+o(1)}\);
4. the result survives the multilevel p-adic normalization of checkpoint 30.

What is **not** proved:

- an arbitrary incomplete weighted physical sum
  \[
  \sum_{c\in\mathcal S}
  w_c\,\chi(\Lambda(c))e_p(\xi c)
  \]
  is not bounded by \(O(\sqrt p)\) merely because the complete sum is;
- entrywise \(p^{-1/2}\) cross-Gram coherence does not by itself give a
  \(p^{-1/2}\) operator norm after summing all \((\chi,\xi)\);
- the principal constant mode \((\chi_0,0)\) must still be identified with a
  paid diagonal/positive component or removed by the existing mean-zero
  signed decomposition.

Therefore checkpoint 33 is a **spectral bridge**, not a scalar-eighth proof.

## 8. Highest-value successor

The next theorem should use one of the existing carriers where the weights
are already organized before absolute values:

### Route A — row-carry Fourier

Insert the Jacobi character before forming the all-\(t\) variance in
checkpoint 17.  The target is to express the mean-zero part of
\[
F_p(\theta)
=
\sum_g\frac{|R_g(\theta)|^2}{N_g}
\]
as a bounded frame combination in the voltage coordinate \(c\).  If one
can keep a single nontrivial \(\chi\) or a square-summable character family
through the row normalization, (27) supplies exactly the desired
\(p^{-1/2}\) cross-factor.

### Route B — shared-anchor cycle trace

On checkpoint 27's polynomial family of exact \(\tau\)-words through one
physical record, Fourier-expand the zero/nonzero return condition in one
minimal-valuation edge coordinate \(c_e\) **before** summing its canonical
slope.  Insert A01's cofactor/Jacobi character on that same edge.  The
complete local kernel is (14); the remaining task is to prove that the
other edge data give an admissible \(\ell^2\) coefficient vector rather
than arbitrary adversarial weights.

### Route C — A05 common-boundary theta

For the common-boundary theta, compare two arms in the same exact selector
cell.  The two-arm return voltage is a difference of sums of \(L_ec_e\).
If the A01/B09 signed coefficient already supplies a nontrivial Jacobi
character on one private edge, (18) is the exact one-edge square-root
cancellation available inside the arm comparison.

The new sharp question is therefore no longer whether B04 voltage and A01
phase are related: they are.  It is whether the genuine row-normalized
physical coefficient can be placed in this complete transform without
losing the \(p^{-1/2}\) gain.

No scalar-eighth closure is claimed.
