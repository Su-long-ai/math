# B09 checkpoint 3 — paired cofactor phases and the cross-switch lift

Date: 2026-12-02  
Branch: \`research/aux-b09-anchored-conic-incidence\`  
Status: exact paired-phase identity and a bounded joint-code fibre are proved; A08 supplies a sharp linear matching negative control. No signed cancellation or scalar-eighth closure is claimed.

## 1. The nonzero-level conic carries two paired Jacobi phases

Let
\[
P(X)=a_3X^3+a_2X^2+a_1X+a_0,\qquad p>3,\quad p\nmid a_3,
\]
and put
\[
Q(u,v)=a_3(u^2+uv+v^2)+a_2(u+v)+a_1.
\]
Thus \(P(u)-P(v)=(u-v)Q(u,v)\).

Take four pairwise distinct residues \(x,y,z,w\in\mathbb F_p\) with
\[
t=P(x)-P(y)-P(z)+P(w)\equiv\delta\pmod p.
\]
Write the four nonzero row values as
\[
g=P(x)-P(y),\qquad g-\delta=P(z)-P(w),
\]
\[
\rho=P(z)-P(x),\qquad \rho+\delta=P(w)-P(y).
\]
The second line follows by rearranging the first conic equation; it is not an additional incidence hypothesis. Assume all four row values are nonzero.

Define
\[
j=x-y,\quad j'=z-w,\quad k=z-x,\quad k'=w-y,
\qquad
\alpha=j/j',\quad \beta=k/k'.
\]
For the original pairing set
\[
\Omega=jQ(z,w)-j'Q(x,y),\qquad \lambda=\Omega/g.
\]
Since \(P(x)-P(y)=g\) and \(P(z)-P(w)=g-\delta\),
\[
\boxed{\lambda=\alpha(1-\delta/g)-\alpha^{-1}.}
\tag{1}
\]
For the switched pairing set
\[
\Omega^\times=kQ(w,y)-k'Q(z,x),\qquad \mu=\Omega^\times/\rho.
\]
Since \(P(z)-P(x)=\rho\) and \(P(w)-P(y)=\rho+\delta\),
\[
\boxed{\mu=\beta(1+\delta/\rho)-\beta^{-1}.}
\tag{2}
\]
Thus the two phase ratios determine the two gap slopes with at most two choices each:
\[
(1-\delta/g)\alpha^2-\lambda\alpha-1=0,
\qquad
(1+\delta/\rho)\beta^2-\mu\beta-1=0.
\]
The leading coefficients are nonzero precisely because \(g-\delta\) and \(\rho+\delta\) are nonzero.

The exact switched defect is
\[
t^\times=P(z)-P(x)-P(w)+P(y)=-t.
\]
If \(\delta\) is the centered representative of the residue and \(t=\delta+pK\), then
\[
t^\times=-\delta-pK.
\]
So the original and switched conics have opposite nonzero residues \((\delta,-\delta)\) and quotient lifts \((K,-K)\) summing to zero. This is the local opposite-residue, zero-sum-lift geometry required by A04.

## 2. Exact paired cofactor identity

A direct expansion gives
\[
\boxed{\Omega+\Omega^\times
=a_3(x-w)(y-z)(x+w-y-z).}
\tag{3}
\]
All lower-degree coefficients \(a_2,a_1,a_0\) cancel. This is an exact integer identity before reduction modulo \(p\).

Put \(h=x+w-y-z\). Since \(j+k=j'+k'\),
\[
\alpha j'+\beta k'=j'+k'.
\]
On the generic cell with \(h\ne0\) and pairwise distinct roots,
\[
\frac{k'}{j'}=\frac{\alpha-1}{1-\beta},
\]
and
\[
x-w=\frac{1-\alpha\beta}{1-\beta}j',
\quad
y-z=-\frac{\alpha-\beta}{1-\beta}j',
\quad
h=(\alpha-1)j'.
\]
The denominators and numerators are nonzero: \(\beta=1\) would force \(\alpha=1\) and \(h=0\); \(\alpha=\beta\ne1\) would force \(y=z\); and \(\alpha\beta=1\) would force \(x=w\).

Substitution into (3) yields
\[
\boxed{
\Omega+\Omega^\times
=-a_3\frac{(1-\alpha\beta)(\alpha-\beta)(\alpha-1)}
{(1-\beta)^2}(j')^3.
}
\tag{4}
\]
In particular, on the generic cell
\[
S:=\Omega+\Omega^\times=\lambda g+\mu\rho
\]
is a nonzero residue. This line relation is the key to the paired character kernel below.

## 3. Bounded fibre of the four-coordinate phase code

**Proposition.** Fix \(p>3\), the cubic \(P\), and a generic nonzero-level cell as above. For any fixed
\[
(g,\rho,\delta,\lambda,\mu)\in\mathbb F_p^5,
\]
there are at most \(24\) ordered residue quadruples \((x,y,z,w)\) producing this code.

**Proof.** The two quadratic equations following (1)–(2) give at most two choices for each of \(\alpha,\beta\). Fix one such pair. By (3),
\[
\Omega+\Omega^\times=\lambda g+\mu\rho.
\]
The coefficient of \((j')^3\) in (4) is nonzero on the generic cell, so there are at most three values of \(j'\). Then \(j=\alpha j'\), \(k'\), and \(k\) are all determined by the displayed slope relations. Finally \(x=y+j\), and
\[
P(y+j)-P(y)=g
\]
is a quadratic equation in \(y\), with leading coefficient \(3a_3j\ne0\); it has at most two roots. Thus each slope pair contributes at most \(3\cdot2=6\) records, and there are at most four slope pairs. \(\square\)

If the physical roots lie in \([1,M]\) with \(M\le Cp\), each residue has at most \(C+1\) physical lifts. Therefore a fixed joint code has at most
\[
24(C+1)^4
\]
physical records. The old equal-row conic is the special case \(\delta=0\).

## 4. Exact bridge to A02's primitive pair matrix

After integral depression, write \(P(X)=X^3+\kappa X+c\), and use A02's pair-sum / pair-norm variables
\[
s=x+w,\quad r=y+z,\qquad
A=x^2-xw+w^2+\kappa,\quad
B=y^2-yz+z^2+\kappa.
\]
Then the exact defect is
\[
t=P(x)+P(w)-P(y)-P(z)=sA-rB.
\]
Moreover
\[
3(x-w)^2=4(A-\kappa)-s^2,\qquad
3(y-z)^2=4(B-\kappa)-r^2.
\]
Squaring (1) gives
\[
\boxed{
9(\lambda g+\mu\rho)^2
=(s-r)^2\bigl(4(A-\kappa)-s^2\bigr)
\bigl(4(B-\kappa)-r^2\bigr).
}
\tag{3}
\]
Thus the sum of the original and switched Jacobi phases is not a free extra coordinate: its square is a polynomial in the same four physical pair-matrix entries whose determinant is the exact defect \(t=sA-rB\).

This is a concrete B09–A02 interface. It does not by itself bound the number of matrices with fixed determinant, but any future determinant theorem can now be tested against the additional phase constraint (3), without discarding the physical root differences.

### Transfer through A02's fixed-outer transition code

Use A02's pair notation
\[
U_0=(x,w),\qquad V_0=(y,z),
\]
with
\[
S_0=s(U_0)=x+w,\quad Q_0=Q(U_0)=x^2+w^2,
\]
\[
S_1=s(V_0)=y+z,\quad Q_1=Q(V_0)=y^2+z^2.
\]
Then the same identity is
\[
\boxed{
(\Omega+\Omega^\times)^2
=(S_0-S_1)^2(2Q_0-S_0^2)(2Q_1-S_1^2).
}
\tag{4}
\]
The factors \(2Q_0-S_0^2=(x-w)^2\) and \(2Q_1-S_1^2=(y-z)^2\) are the two physical pair-gap squares.

A02's arbitrary-level fixed-outer theorem says that, for fixed outer pair \(U_0,U_1\), the exact transition code
\[
(\beta,b,\Delta_\square R,W_\square)
\]
first fixes \(d=Q(V_0)-Q(V_1)\), then leaves at most two values of the base sum defect \(h=S_0-S_1\). For each \(h\), it fixes \(S_1\) and then \(Q_1\) linearly. Therefore the right side of (4), and hence
\[
(\lambda g+\mu\rho)^2=(\Omega+\Omega^\times)^2,
\]
takes at most two values on one fixed-outer, fixed-code fibre. Over \(\mathbb F_p\), the linear combination \(\lambda g+\mu\rho\) itself takes at most four values.

This is stronger than merely appending an arbitrary function to A02's eight-to-one code: it identifies the specific paired Jacobi combination and shows that its *square* is controlled by the two possible base-sum branches. On the main fixed-\((p,t,T)\) cell, the exact level can only further thin these branches. The deterministic B09 regression now also checks (4) in A02's \((S,Q)\) coordinates.

## 5. A08 negative control: both phase ratios can be fixed on a linear matching

Use A08's square-product direction
\[
v=(289,78,2809,2808).
\]
For its ordered roots \((x,y,z,w)\), the two gap ratios are fixed:
\[
\alpha=\frac{289-78}{2809-2808}=211,
\qquad
\beta=\frac{2809-289}{2808-78}=\frac{12}{13}.
\]
Hence both phase ratios are fixed:
\[
\lambda=211-211^{-1},\qquad
\mu=12/13-13/12.
\]

At \(p=10007\equiv2\pmod3\), the A08 family
\[
(x,y,z,w)=pA_0+r v,\qquad
A_0=(5661696,10893168,54336,2808),
\]
has exact defect \(t=p^3C_0\), where
\[
C_0=-1111111014653925143040.
\]
A greedy conflict selection among \(1\le r\le100\) retains 88 parameters with all 352 root residues pairwise distinct. On these 88 records:
- \(\lambda=3436\) and \(\mu=2245\) are fixed;
- all 88 original row labels \(g\) are distinct;
- all 88 cross-transition rows \(\rho\) are distinct;
- the 88 integer \(\Omega\)'s are distinct;
- the 88 integer \(\Omega^\times\)'s are distinct;
- the exact integer defect is common.

The test is in \`check_a08_joint_phase_matching\`. The previous cofactor-bridge checkpoint also records a subpower-loss thinning of this same affine architecture to common primitive determinant / common lift; since \(\alpha,\beta\) are constant and the row maps are injective in \(r\), that thinning preserves the two fixed phase ratios and the row distinctness.

Therefore a sublinear bound for a fixed \((\lambda,\mu)\)-fibre is false, even with distinct \(g,\rho,\Omega,\Omega^\times\) and root-disjoint records. This family is a matching, not a cycle-rich family. The main-cycle rainbow/cycle structure is still the extra ingredient that a closing estimate must exploit.

## 6. New external-theorem audit

### Mohammadi–Stevens, *Low-energy decomposition results over finite fields*, Theorem 1

For \(|A|\le p^{5/8}\) and a non-degenerate quadratic \(f\), their theorem partitions \(A=S\sqcup T\) with
\[
\max\{\mathsf E(S),\mathsf E_f(T)\}\lesssim |A|^{14/5}.
\]
The sparse-root size \(n\asymp p^{1/2}\) is in range, and the pair norm \(x^2-xy+y^2+\kappa\) is a non-degenerate quadratic for \(p>3\). This is a real nearby tool.

It does not directly bound the present conic energy. The latter is the energy of the cubic bivariate map
\[
F(x,y)=P(x)-P(y),
\]
or equivalently the fixed-level determinant incidence \(sA-rB=t\). The theorem's \(\mathsf E_f\) counts equality of the quadratic pair norm itself; it does not count the determinant relation with the pair sums attached. In particular, the generic slope \(\alpha\ne1\) is precisely where the conic is not the untwisted quadratic-energy fibre. A usable extension would need a *joint* energy decomposition for the two-coordinate pair map
\[
(x,y)\longmapsto (x+y,\ x^2-xy+y^2+\kappa),
\]
not merely a low-energy decomposition for its second coordinate.

### Kerr–Mohammadi–Shparlinski, *Additive Energy of Polynomial Images*, Theorems 1.1–1.3

These theorems concern the image of a consecutive interval under one monic polynomial over \(\mathbb Z_m\). They are relevant to a genuinely interval-parametrized one-dimensional subfamily, but not to arbitrary sparse physical \(A\): the current conic energy mixes four root roles and, in the A08 sharp example, four affine cubic branches. The interval-image hypothesis does not survive arbitrary thinning or replacement by a general sparse root set. This is a scope mismatch, not a contradiction to the paper.

## 7. Complete-line Jacobi cancellation and its exact limitation

The paired phases give a classical complete-line identity. Let \(\chi\) be a nontrivial multiplicative character of \(\mathbb F_p^\times\), extended by \(\chi(0)=0\). For nonzero \(g,\rho,S\),
\[
\boxed{
\sum_{\substack{\lambda,\mu\in\mathbb F_p\\g\lambda+\rho\mu=S}}
\chi(\lambda)\overline{\chi(\mu)}
=
-\chi(-1)\chi(\rho)\overline{\chi(g)}.
}
\tag{5}
\]
Indeed, substitute \(\mu=(S-g\lambda)/\rho\), then \(\lambda=(S/g)u\); the sum becomes
\[
\chi(\rho)\overline{\chi(g)}
\sum_{u\in\mathbb F_p}\chi(u)\overline{\chi(1-u)}
=
-\chi(-1)\chi(\rho)\overline{\chi(g)}.
\]
This is the Jacobi-sum identity \(J(\chi,\bar\chi)=-\chi(-1)\). The complete sum has modulus one.

There is also an operator form. For fixed \(g,\rho,S\ne0\), the map
\[
\phi(\lambda)=\frac{S-g\lambda}{\rho}
\]
is an affine permutation of \(\mathbb F_p\). Hence the matrix
\[
K_{\lambda,\mu}
=\mathbf 1_{\{g\lambda+\rho\mu=S\}}
\chi(\lambda)\overline{\chi(\mu)}
\]
has exactly one unit-modulus entry in each row and column: it is a monomial unitary matrix. Therefore, for any two vectors \(a,b\in\ell^2(\mathbb F_p)\),
\[
\boxed{
\left|\sum_{g\lambda+\rho\mu=S}
a(\lambda)\overline{b(\mu)}
\chi(\lambda)\overline{\chi(\mu)}\right|
\le \|a\|_2\|b\|_2.
}
\tag{5a}
\]
This bound also applies when \(a,b\) are supported on incomplete phase sets. What it does *not* cover is a general weight \(w(\lambda,\mu)\) supported on an arbitrary subset of the line; such a weight needs a rank-one decomposition with controlled nuclear norm.

### Physical rank-one weights: bounded-fibre graph decomposition

The physical coefficient of one record has the exact pair factorization
\[
\omega_{x,y,z,w}
=c_xc_w\overline{c_yc_z}
=(c_x\overline{c_y})\overline{(c_z\overline{c_w})}
=\overline{(c_z\overline{c_x})}(c_w\overline{c_y}).
\]
For fixed \((g,\rho,\delta,S)\), the line equation makes \(\mu=\phi(\lambda)\) a bijective function of \(\lambda\). The bounded-fibre proposition with fixed \(\delta\) gives at most 24 physical records for each \(\lambda\), since \(\mu\) is already determined by the line. Color each such fibre with at most 24 colors, obtaining subfamilies \(\mathcal R_1,\ldots,\mathcal R_{24}\) on which both \(\lambda\) and \(\mu\) are injective.

On one subfamily define
\[
a_j(\lambda_r)=c_xc_w,\qquad
b_j(\mu_r)=c_yc_z
\]
for its unique record \(r=(x,y,z,w)\) at those phase coordinates. Then its physical weighted character sum is exactly a bilinear form for the monomial-unitary kernel. Summing the resulting \(\ell^2\) bounds over the at most 24 colors and applying Cauchy–Schwarz across colors gives the **no-loss paired Bessel estimate**
\[
\boxed{
\left|
\sum_{r\in\mathcal R_{g,\rho,\delta,S}}
c_xc_w\overline{c_yc_z}\,
\Phi(\lambda_r)\overline{\Psi(\mu_r)}
\right|
\le
\left(\sum_{r\in\mathcal R_{g,\rho,\delta,S}}|c_x|^2|c_w|^2\right)^{1/2}
\left(\sum_{r\in\mathcal R_{g,\rho,\delta,S}}|c_y|^2|c_z|^2\right)^{1/2}.
}
\tag{5b}
\]
Here \(|\Phi|,|\Psi|\le1\); in particular one may take multiplicative characters. There is no factor 24: the color decomposition is followed by Cauchy–Schwarz, and the two squared norms sum over the original records. Any fixed row normalization, in particular \(1/(N_gN_h)\), factors out unchanged from both sides. More generally the same proof works for any physical coefficient \(U(x,w)\overline{V(y,z)}\).

This resolves the earlier separability concern at the level of a fixed \((g,\rho,\delta,S)\) slice: the pushed-forward coefficient need not be globally rank one in \((\lambda,\mu)\); bounded fibres split it into at most 24 graph-supported rank-one pieces. What remains is to sum (5b) over the row/phase slices with the exact \(1/(N_gN_h)\) weights and prove that its endpoint \(\ell^2\) energies are at the required scale.

The deterministic \(p=101\) regression groups all 336 sparse-root records into 328 \((g,\rho,S)\) lines (maximum two records per line), uses nonconstant complex endpoint coefficients, and verifies (5b) in every group. The maximum observed ratio is \(1\), so the bound is sharp at this local level.

The zero line is a genuine resonance:
\[
\boxed{
\sum_{g\lambda+\rho\mu=0}
\chi(\lambda)\overline{\chi(\mu)}
=
(p-1)\overline{\chi(-g/\rho)}.
}
\tag{6}
\]
For the physical generic conic record, \(S=\Omega+\Omega^\times=a_3(x-w)(y-z)h\) is a \(p\)-unit, so the \(S=0\) resonance is excluded by the current pairwise-difference and \(h\)-unit cleanup.

The product of the two normalized Jacobi phases is exactly the summand:
\[
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\Omega)\overline{\chi(g)}
\overline{\chi(\Omega^\times)}\chi(\rho).
\]
This is a potentially useful A01 cross-phase kernel.

**Limitation:** the physical records occupy only a subset
\[
\Lambda_{g,\rho,\delta,S}\subseteq\mathbb F_p
\]
of the complete line \(\mu=(S-g\lambda)/\rho\). The complete Jacobi identity does not bound an arbitrary incomplete weighted sub-sum. The joint-code fibre bound controls multiplicity at each phase point, not the density or pseudorandomness of \(\Lambda_{g,\rho,\delta,S}\). A08 remains a mandatory warning against silently replacing the physical support by the whole line.

The Legendre-character regression checks (5) for two nonzero \(S\) values and (6) for \(S=0\), at \(p=101\).

## 8. Tensor Bessel form for A04's opposite-residue zero-sum pair

Consider an A04 switched covariance atom, represented by two four-root transitions
\[
R_+=(x_+,y_+,z_+,w_+),\qquad
R_-=(x_-,y_-,z_-,w_-),
\]
whose exact defects are
\[
t_+=\delta+pK,\qquad t_-=-\delta-pK.
\]
Thus their modular conic levels are \(\delta,-\delta\), and their quotient lifts sum to zero. Apply the nonzero-level construction separately to \(R_+\) and \(R_-\), obtaining phase coordinates
\[
(\lambda_+,\mu_+),\qquad(\lambda_-,\mu_-),
\]
row data \((g_\pm,\rho_\pm)\), and phase sums \(S_\pm\). Each transition lies on its own affine phase line
\[
\mu_\pm=\phi_\pm(\lambda_\pm)
=\frac{S_\pm-g_\pm\lambda_\pm}{\rho_\pm}.
\]
The two maps \(\phi_+,\phi_-\) are permutations of \(\mathbb F_p\).

For fixed internal row/level/phase-sum data, each transition has at most
\[
L=24(C+1)^4
\]
physical preimages, where \(M\le Cp\). Hence the paired eight-root code has at most \(L^2\) preimages. Partition the physical pairs into at most \(L^2\) classes so that
\[
(\lambda_+,\lambda_-,K)\longmapsto
(\mu_+,\mu_-,-K)
\]
is injective on each class. This map is a product of two affine permutations and the sign permutation on the integer lift, so its kernel is a partial monomial unitary operator.

Let \(\zeta_+\) and \(\zeta_-\) be the two physical transition coefficients. A04's exact switching identity gives the covariance coefficient as
\[
\zeta_+\zeta_-=A(R_+)\overline{B(R_-)},
\qquad A=\zeta_+,\quad B=\overline{\zeta_-}.
\]
The additive Fourier phases cancel because
\[
e(\theta t_+)e(\theta t_-)=1.
\]
Consequently, for any unit-modulus phase multipliers \(\Phi_\pm,\Psi_\pm\), the same graph decomposition and Cauchy–Schwarz argument give
\[
\boxed{
\left|
\sum_{(R_+,R_-)\in\mathcal P}
\zeta_+\zeta_-\,
\Phi_+(\lambda_+)\overline{\Psi_+(\mu_+)}
\Phi_-(\lambda_-)\overline{\Psi_-(\mu_-)}
\right|
\le
\left(\sum_{\mathcal P}|\zeta_+|^2\right)^{1/2}
\left(\sum_{\mathcal P}|\zeta_-|^2\right)^{1/2}.
}
\tag{7}
\]
There is no \(L\) or \(L^2\) loss: after partitioning, apply the tensor-product unitary bound on each class, then Cauchy–Schwarz across the classes. The original covariance normalization \(1/(N_gN_h)\) remains a fixed prefactor throughout; it is not replaced by crossed-row populations.

This gives a local paired Bessel estimate for the exact opposite-residue, zero-sum-lift family, not just for the \(\delta=0\) four-root subcase. It is the strongest current B09 interface to A04/A01.

**What is still open:** (7) has endpoint transition energies on its right-hand side. It does not yet show that summing these energies over all original row pairs and lift values is \(n^{-1+o(1)}\). The global sum must still use A02's exact transition code, A04's quotient-LCM dispersion, and A01's medium/small-row pruning without changing \(1/(N_gN_h)\).

## 9. Explicit A04–A02 dictionary for the eight-root covariance

Write A04's two switched transitions as
\[
R_+=(x,y,u,v)=(c,d),\qquad
R_-=(u',v',x',y')=(d',c'),
\]
where \(c=(x,y)\), \(d=(u,v)\), \(d'=(u',v')\), and \(c'=(x',y')\). Their exact defects are
\[
t_+=P(x)-P(y)-P(u)+P(v)=\delta+pK,
\]
\[
t_-=P(u')-P(v')-P(x')+P(y')=-\delta-pK.
\]

The A02 pair vertices for these same eight roots are
\[
U_0=(x,v),\quad V_0=(y,u),\qquad
U_1=(u',y'),\quad V_1=(v',x').
\]
With \(T(a,b)=P(a)+P(b)\),
\[
T(U_0)-T(V_0)=t_+,\qquad
T(U_1)-T(V_1)=t_-.
\]
Thus the A04 opposite-residue, zero-sum-lift atom is exactly an A02 rectangle with fixed outer pair \(U_0,U_1\) and inner pair \(V_0,V_1\).

The physical coefficient also becomes exactly rank one in these A02 variables. Define
\[
\mathsf B_\theta(a,b)
=w_aw_b\,e\!\left(\theta(P(a)+P(b))\right).
\]
Then
\[
\zeta_+=\mathsf B_\theta(U_0)\overline{\mathsf B_\theta(V_0)},
\qquad
\zeta_-=\mathsf B_\theta(U_1)\overline{\mathsf B_\theta(V_1)},
\]
and therefore
\[
\boxed{
\zeta_+\zeta_-
=
\bigl[\mathsf B_\theta(U_0)\mathsf B_\theta(U_1)\bigr]
\overline{\bigl[\mathsf B_\theta(V_0)\mathsf B_\theta(V_1)\bigr]}.
}
\tag{8}
\]
The exact zero-sum lift is what cancels the total \(\theta\)-phase. This is the same physical rank-one coefficient product that A04 requires preserving.

A02's generic fixed-outer code
\[
(\beta,b,\Delta_\square R,W_\square)
\]
has absolute fibre at most \(8\) for \((V_0,V_1)\). Therefore it is already an eight-to-one code for the full A04 covariance atom. The two B09 phase sums \(S_+\) and \(S_-\) are functions of \((U_0,V_0)\) and \((U_1,V_1)\), respectively; they are consequently fixed up to at most eight possibilities on one A02 code fibre. The sharper square formula in (4)–(5) gives at most two values per fixed-outer branch.

The A02 generic condition \(abc\ne0\) is the active rich-fan branch. Its \(b=0\) transitions have at most \(n^{3+o(1)}\) total mass against \(n^{4-o(1)}\) generic transitions and are handled separately in A02. Thus the phase-sum stratification does not create a new large multiplicity on the current rich fan.

This dictionary is the exact bridge: B09 supplies the nonzero-level paired phase and Bessel kernel on each four-root transition; A02 supplies the bounded eight-root transition code for the A04 covariance pair.

## 10. Current decision and successor

1. The nonzero-level phase map is now explicit:
   \[
   \lambda=\alpha(1-\delta/g)-\alpha^{-1},\qquad
   \mu=\beta(1+\delta/\rho)-\beta^{-1}.
   \]
   Its joint code has at most 24 residue records on the generic cell.
2. The original and switched defects are \(\delta+pK\) and \(-\delta-pK\), so the A04 zero-sum lift is built into the same four-root geometry.
3. The no-loss paired Bessel estimate extends to arbitrary unit-modulus phase multipliers and to the tensor pair. The physical coefficient remains rank one, and the original \(1/(N_gN_h)\) normalization is unchanged.
4. A02's fixed-outer code is exactly an eight-to-one code for the A04 eight-root covariance atom under the dictionary in §9.
5. The remaining global obstruction is to sum the endpoint transition energies over all A02 code values, original row pairs, and lifts, using A04's quotient-LCM dispersion and A09's weighted surface energy before A01 takes absolute values. The local Bessel bound alone does not yet give the required global saving.
6. Keep the A08 linear matching as a mandatory negative control: fixed phase ratios and distinct row/cofactor labels do not imply superlinear dispersion or cycle structure.

**Next concrete task:** rewrite the two endpoint energies in (7) entirely in the A02 variables \((U_0,U_1,V_0,V_1)\), then compare their weighted sum over the four-coordinate code with A09's \(n^{4+o(1)}\) hereditary surface-energy bound. The goal is to identify the exact remaining factor between that positive-energy scale and A01's signed endpoint, without changing the original row normalization.
