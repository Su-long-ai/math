# Native fine-minus-coarse crossed source and its actual baselines

2026-12-15 UTC · **Exact fine-digit source and arithmetic receiver
identities. No original centered energy lower or target bound.**

Fix one true nonzero \(h=a-c=b-d\) and positive weights on
the actual pairs from both stocks. Put \(c_0=-h\), \(k_*=b-a\),
\(m=4c_0k_*\). At a native \(p\mid a\) with \(p\nmid b c d\),
the quartic in the [linked trace](polylog-friable-energy-linked-squared-sideband.md)
degenerates modulo \(p\) to \((v^2+m)^2\), so its weight
is \(1\) at units except the at-most-two exact zero classes.
Use this weight pulled back from \(p\) at depth \(p^2\).

## 1. Exact physical crossed kernel

For a second true word on the **same literal \(h\)**, put
\(k_*'=b'-a'\) and use the opposite witness readings
\(v_1=\alpha k_*'\), \(v_0=-\alpha k_*'\), \(\alpha\) a unit.
Their candidate lag is
\(\Delta_1=2\alpha k_*'\), \(\Delta_2=8c_0/\alpha\).
For the first word, completing the squared trace at depth
\(p^2\) counts
\[
 v-v'=\Delta_1,\quad vv'=-m\Delta_1/\Delta_2
\]
with weights at their old residues. The discarded frequency
grid with both frequencies divisible by \(p\) counts exactly
the same equations modulo \(p\): its trace scales by \(p\)
in each amplitude and agrees with the probability
Fourier normalization at that level. Their difference
for this genuinely crossed lag is exactly
\[
       K_p(k_*-k_*')
         =p{\bf1}_{p^2\mid k_*-k_*'}-{\bf1}_{p\mid k_*-k_*'} .     \tag{1}
\]
Indeed the discriminant divided by \((2\alpha k_*')^2\)
is \(1-k_*/k_*'\). If it is nonzero mod \(p\) all roots
lift simply with unchanged weights, giving zero. At
one-depth coincidence the doubled root has weight product
1 provided \(\alpha^2 k_*+4c_0\not\equiv0\bmod p\).
There is one coarse root, while the number of fine lifts
is \(p\) or zero exactly as (1) states. The same computation
also works at an ordinary prime with the nondegenerate
old weight: the two opposite doubled roots have equal
quadratic weights, so their product is 1 when not zero.
The native case uniquely has the simpler residue weight
gate and reciprocal separability below. No gate on the
ordinary word is silently treated as an independent mask.

For genuine squarefree native \(q\mid a,a'\) with \(p\mid q\)
satisfying these unit conditions, tensor (1) over the actual
factors of \(q\). One common \(\alpha\)-tuple suffices for a
large share of the weighted words by averaging: for each
\(p\) and each admissible word at most two \(\alpha\)'s make
the doubled-root weight zero. The good private factors here
exceed \((\log T)^{6/5}\), so \(\sum_{p\mid q}1/p=o(1)\).
This choice is at the actual native labels, not at separate
moduli substituted into the final variable.

## 2. True crossed positivity with a digit restriction

Fix one true low class of \(k_*\bmod q\). On its high CRT
digits, the tensor kernel in (1) is the positive semidefinite
matrix \(\bigotimes_{p\mid q}(pI-J)\). A simultaneous
half-digit color restricts the \(p\)-th digit to at most
\((p+1)/2\) positions for each low class. The restricted
matrix lower eigenvalue is \(\prod_{p\mid q}(p-d_p)\)
if \(d_p\) positions are retained. Cauchy within each
low class, using the product of the number of positions,
therefore gives a lower \((1-o(1))\sum_r W_r^2\), where
\(W_r\) is the true retained weight in low class \(r\).
Weighted pigeonholing one color costs \(2^{\omega(q)}=T^{o(1)}\).
Consequently the genuine off-diagonal carries positive mass
of scale \(R^2/q\) up to subpowers whenever the old physical
stock weight \(R\) comfortably exceeds \(q^2\); the
whole literal diagonal costs at most \(\varphi(q)R\).
This is a source for real crossed tuples, not just pointwise
positivity on twice the same tuple. Taking \(q\) small
enough relative to a genuinely rich row is essential.

However this source may be entirely induced by the mask.
At one local \(p\) and a true low class, write the high
\(k_*\)-digit stock as \(W=A^\sim *B\), with actual convolution
of \(a/p\) and the high digit of \(b\). Use unnormalized
Fourier transforms, \(R=\widehat W(0)\).
If \(M_\omega\) is a translate of a fixed \(d\)-digit mask,
an exact averaging calculation gives
\[
 \mathbb E_\omega\sum_{\tau\ne0}|\widehat{W M_\omega}(\tau)|^2
 = R^2(d/p)(1-d/p)
   +p^{-2}\sum_{\lambda\ne0}|\widehat W(\lambda)|^2
                       (p d-|\widehat M(-\lambda)|^2).           \tag{2}
\]
The same conclusion follows by centering \(W\) before
applying the mask. Masking a flat \(W\) supplies the
whole first term, even though its original nonprincipal
energy is zero. For CRT product tests all partially
principal coordinates must likewise be accounted for.

Even the actual unit hole in \(a/q\) alone cannot repair
this missing centered lower. An exact synthetic one-prime
countermodel is \(A(t)=1-\cos(2\pi t/p)\), nonnegative and
zero exactly at \(t=0\). A 3-point nonnegative measure \(B\)
can have both \(\widehat B(\pm1)=0\), taking three
unit phases whose convex hull contains 0 and using their
barycentric weights. Then \(A^\sim*B\) is exactly flat.
For any sufficiently large \(p\) the points may all
be units (near three equispaced phases but none at 1).
CRT tensors retain a unit-hole stock and subpower support
for the other lane, yet zero originally centered response.
These are synthetic digit distributions, **not** claimed
examples of the actual smooth stocks.

There is a second exact alternative to the half-digit
restriction. Multiply \(K_p(d)\) by \(e_{p^2}(j d)\) and
average \(j\in\mathbb F_p^\times\) using literal representatives.
The resulting kernel is
\[
 \frac{p(p-2)}{p-1}\mathbf1_{p^2\mid d}
       +\frac1{p-1}\mathbf1_{p\mid d},
\]
entrywise nonnegative. This selects a common literal
retune across the physical row, but the shifted spectrum
now contains zero; on a flat high-digit stock its whole
certified mass is exactly this newly moved zero component.
It does not circumvent (2).

## 3. Unmasked fixed-pair supplier and a genuine ratio obstruction

If we keep the **same literal \(b,d\)** in both crossed
positions, the nonzero coarse class is fixed. The high
frequency stock is just the actual cofactor \(a/q\),
which is a unit for a squarefree private mark.
For primitive \(\tau\bmod q\),
\[
  \sum_{\tau\ {\rm prim}}\widehat A(\tau)=\mu(q)R_A,\qquad
  \sum_{\tau\ {\rm prim}}|\widehat A(\tau)|^2
                                      \ge R_A^2/\varphi(q).
\]
Ramanujan on the true unit residues proves this without any
half-digit mask. Removing the literal \(a=a'\) costs
\(\varphi(q)R_A\). There is actual positive off-diagonal
mass if \(R_A\gg q^2\), but the bound is saturated by
\(A\) uniform on the units. It repeats one true lane,
so neither a free two-lane crossed lower nor a surplus
over the natural unit baseline follows.

At depth \(q^2\) a primitive character has exact wild
part \(\chi(1+qz)\), an additive \(\kappa z\bmod q\).
For the same actual \(a=q u_0\) and unit \(b\) one has
\[
                 \chi(b-a)=\chi(b)e_q(-\kappa u_0/b).
\]
This carries the genuine ratio \(u_0/b\).
Its exact real collisions on disjoint prime palettes
are only the physical repeats, since \(ab'=a'b\) fixes
both factors. Its **modular** aliases are the actual native
divisibility \(q^2\mid ab'-a'b\), not a raw isolated
gap. The tame factor \(\chi(b)\) is present in the
original receiver. Summing tame and wild after completing
both frequencies recombines to (1); dropping \(\chi(b)\)
while keeping the ratio changes the test. A useful
unsummed receiver would need to control these genuine
nonzero determinant aliases, or exhibit a shared
high-frequency original response before that recombination.

**Next falsifiable step:** measure the actual two-lane digit
excess after subtracting the flat component in (2) at the
same native \(q,h\), or find an uncompensated receiver for
the same physical ratio with its tame factor kept. No
new exponent is claimed.
