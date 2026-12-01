# A01 — constant modular three-code and the dual-hyperbola obstruction

Status: **PROVED structural/harmonic reduction.**  The dual-hyperbola
Fourier concentration bound remains OPEN.

Fix one good first prime \(p\nmid6a\) and its injective root core.

For a first-prime output record
\[
r=(x,y,z,w)
\]
write the outer and inner pair vertices
\[
U=(x,w),\qquad V=(y,z).
\]
Let
\[
T(u,v)=P(u)+P(v),
\qquad
\Phi(u,v)=\phi(u)+\phi(v),
\qquad
\phi(u)=3au^2+2bu.
\]
Since \(p\mid t(r)\),
\[
T(U)\equiv T(V)\pmod p.
\]

Define the modular three-code
\[
\boxed{
C=T(U)=T(V),\qquad
A=\Phi(U),\qquad
B=\Phi(V)
\quad(\bmod p).
}
\tag{1}
\]

## 1. The \((C,A,B)\) code has absolute fibre at most \(36\)

Fix \(C,A\in\mathbf F_p\) and an outer ordered pair \(U=(x,w)\).
Put
\[
s=x+w,\qquad q=xw.
\]
The potential equation is
\[
A=3a(s^2-2q)+2bs,
\]
so
\[
q=\frac{3as^2+2bs-A}{6a}.
\tag{2}
\]

The pair-score equation
\[
P(x)+P(w)=C
\]
then becomes the cubic equation
\[
\boxed{
3a^2s^3+6abs^2
+(4b^2-6ac-3aA)s
+(6aC-2bA-12ad)=0.
}
\tag{3}
\]
Its leading coefficient is nonzero.  Hence there are at most three values
of \(s\); for each \(s\), equation
\[
X^2-sX+q=0
\]
gives at most two ordered roots.  Therefore
\[
\#\{U:T(U)=C,\ \Phi(U)=A\}\le6.
\tag{4}
\]

The same argument with \(B\) gives at most six inner ordered pairs.
Consequently
\[
\boxed{
\#\{r:(C(r),A(r),B(r))=(C,A,B)\}\le36.
}
\tag{5}
\]

This is a finite-field statement; no integer divisor bound is used.

## 2. The row-normalized pushforward keeps the \(n^{-2}\) \(\ell^2\) scale

Before the harmless exact-zero/repeated-root deletions, let
\[
\lambda_r
\]
be the genuine first-prime positive base weight.  If \(N_g\) is the size
of score row \(g\), then every ordered pair of first chords in that row
has
\[
\lambda_r=\frac1{n^2N_g}.
\]
Therefore
\[
\sum_r\lambda_r^2
\le
\frac{\#\{g:N_g>0\}}{n^4}
\le
\frac p{n^4}.
\tag{6}
\]

Push the measure to the code space:
\[
f_p(C,A,B)
=
\sum_{r:\,\mathrm{code}(r)=(C,A,B)}
\lambda_r.
\tag{7}
\]
By (5) and Cauchy,
\[
\boxed{
\|f_p\|_2^2
\le
36\sum_r\lambda_r^2
\le
\frac{36p}{n^4}.
}
\tag{8}
\]
Also
\[
\|f_p\|_1\le1.
\]

At the fixed-ratio first-prime scale \(p=n^{2-o(1)}\), (8) is
\[
n^{-2+o(1)}.
\]

Thus retaining the pair-score residue \(C\) prevents the one-dimensional
loss that occurs if the measure is projected directly to \((A,B)\).

## 3. The switching labels are exactly a linear difference and a split
quadratic distance

For two records \(r_0,r_1\), their switching offset is
\[
\Delta_{\rm sw}
=
C_1-C_0.
\tag{9}
\]
The centered A03 label is
\[
W_\square
=
-(A_1-A_0)(B_1-B_0).
\tag{10}
\]

After the A02 nondegenerate deletions, the super-fifth colored reservoir
has
\[
\boxed{
\Delta_{\rm sw}\ne0,\qquad
A_1-A_0\ne0,\qquad
B_1-B_0\ne0
\quad(\bmod p).
}
\tag{11}
\]

So the modular residual is the difference map
\[
\boxed{
\Psi(\Delta C,\Delta A,\Delta B)
=
\bigl(\Delta C,\ \Delta A\,\Delta B\bigr)
}
\tag{12}
\]
restricted to the completely nonzero sector.

## 4. Fourier kernel of the multiplicative hyperbolas

For \(w\ne0\), let
\[
K_w(r,s)
=
\sum_{u\in\mathbf F_p^\times}
e_p\!\left(-ru-sw/u\right).
\tag{13}
\]
This is the Fourier transform of the hyperbola
\[
uv=w.
\]

For nonzero
\[
r,s,r',s'\in\mathbf F_p^\times,
\]
an exact expansion and the orthogonality of \(w\) give
\[
\boxed{
\sum_{w\ne0}
K_w(r,s)\overline{K_w(r',s')}
=
p^2\,1_{rs=r's'}-(p+1).
}
\tag{14}
\]

Thus the large correlations of the entire family of physical
multiplicative hyperbolas occur **exactly** on dual hyperbolas
\[
\boxed{rs=\kappa.}
\tag{15}
\]

There is no hidden exceptional algebraic family away from the coordinate
axes: the dual obstruction is again the split product.

## 5. Exact nonzero-frequency Gram block for the joint map

Use the unnormalized Fourier transform
\[
\widehat f(\gamma,r,s)
=
\sum_{C,A,B}
f(C,A,B)
e_p(-\gamma C-rA-sB).
\tag{16}
\]

The Fourier transform of the fibre
\[
\{\Delta C=c,\ \Delta A\Delta B=w\}
\]
is
\[
e_p(-\gamma c)K_w(r,s).
\]
Summing over \(c\) first forces equality of the dual \(C\)-frequency.

Define, for
\[
\gamma\in\mathbf F_p,\qquad
\kappa\in\mathbf F_p^\times,
\]
the dual-hyperbola Fourier mass
\[
\boxed{
S_{\gamma,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2.
}
\tag{17}
\]

On the block where all four dual \(A,B\) frequencies are nonzero, the
Gram quadratic form of the joint labels is exactly
\[
\boxed{
\frac1{p^3}
\sum_{\gamma,\kappa}S_{\gamma,\kappa}^2
-
\frac{p+1}{p^5}
\sum_\gamma
\left(
\sum_\kappa S_{\gamma,\kappa}
\right)^2.
}
\tag{18}
\]

The coordinate-axis blocks have to be retained separately; (18) is not
being asserted as the whole positive energy.  Its purpose is to identify
the only nontrivial nonzero-frequency concentration mechanism.

The first term shows the precise successor:

> control the Fourier energy of the genuine first-prime measure on the
> dual hyperbolas \(rs=\kappa\).

A uniform/subpower bound at the natural average scale would turn the
joint \((\Delta_{\rm sw},W_\square)\) label into the desired modular
dispersion estimate.

## 6. The Fourier transform itself factorizes by true first-prime score rows

The measure \(f\) is not arbitrary.

Let
\[
\mathcal R_g
=
\{(x,y):P(x)-P(y)\equiv g\pmod p\},
\qquad
N_g=|\mathcal R_g|.
\]
For the untrimmed positive conditional output define
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p\!\left(
-\gamma P(x)-r\phi(x)-s\phi(y)
\right).
\tag{19}
\]

A second chord \((z,w)\in\mathcal R_g\), after reversing its endpoints,
is a chord in \(\mathcal R_{-g}\).  Therefore the three-code Fourier
transform has the exact row factorization
\[
\boxed{
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_{g:N_g>0}
\frac{
L_g(\gamma,r,s)
L_{-g}(\gamma,r,s)
}{N_g}.
}
\tag{20}
\]

This is the harmonic form of the real first-prime normalization.
It retains:

- the reciprocal row population \(1/N_g\);
- the actual cubic score relation defining each row;
- the quadratic potential phases that create \(W_\square\).

The harmless later deletions subtract a positive submeasure, so (20) is
the correct parent kernel for an upper-bound argument.

## 7. Highest-value remaining theorem

The residual has now been reduced to a concrete harmonic statement:

> prove that the row-factorized expression (20) cannot place excessive
> Fourier \(\ell^2\)-mass on many dual hyperbolas
> \[
> rs=\kappa
> \]
> simultaneously, after the nonzero-axis deletions.

This is materially sharper than asking for generic finite-field
equidistribution.  It is also exactly where A01's earlier cofactor-chirp
orthogonality can interact with A03's centered product:
the bad dual sets are multiplicative, while the individual gap/cofactor
phases already have exact additive orthogonality.

A proof may use Mellin characters on \(rs=\kappa\), but it must be applied
to the row-factorized kernel (20), not to an arbitrary measure on
\(\mathbf F_p^3\).
