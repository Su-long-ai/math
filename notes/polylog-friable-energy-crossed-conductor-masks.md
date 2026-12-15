# Crossed conductor masks on genuine ramified arcs

2026-12-15 UTC · **Exact local identities, not a bound for the
signed small primitive spectrum.**

The [ramified Dirichlet cover](polylog-friable-energy-exact-primitive-conductor.md)
allows all four multiplicative characters in every retained lane
to be taken primitive at each ramified prime. The identities below
describe exactly what the deepest **crossed** conductor cuts do.
They show both a genuine restriction and a barrier: completing
all three character axes can leave weight one on real exact
equality even when local generic stationary estimates are small.

## 1. Conventions and CRT

On \(U_q\), put
\[
 C(\chi)=\sum_u\mu(u)\overline{\chi(u)},\quad
 g_q(\chi)=q^{-1/2}\sum_u\chi(u)e_q(u),\quad m=\varphi(q).
\]
For unit inputs \(a,b,c,d\) (each drawn from the actual lane),
write \(H=a+b-c-d\), \(S=a+b\), \(D=a-c\), \(T=a-d\).
The normalized primitive additive fourth moment is
\[
 \frac{q^2}{m^4}\sum_{\chi,\rho,\eta}
 C(\chi)C(\rho\bar\chi)
 \overline{C(\chi\bar\eta)C(\rho\eta\bar\chi)}
 g_q(\chi)g_q(\rho\bar\chi)
 \overline{g_q(\chi\bar\eta)g_q(\rho\eta\bar\chi)}.
\]
This follows from character expansion of each additive factor and
orthogonality in the one common unit numerator. Label the four
characters \(\chi_1,\ldots,\chi_4\) in that order, so
\(\chi_1\chi_2=\chi_3\chi_4\). The three crossed invariants are
\(\rho=\chi_1\chi_2,\ \eta=\chi_1/\chi_3,\ \zeta=\chi_1/\chi_4\).
The phase of the opened \(C\) weights is
\(\chi(bc/(ad))\rho(d/b)\eta(d/c)\).
Under CRT the unit Gauss local scaling phases cancel in a quartet
because its character products agree. For masks which factor over
prime powers, the **opened physical kernel** factors exactly over
the local prime powers. This does not factor an actual root's
weights or confuse independently chosen CRT residues with actual
smooth roots.

## 2. The completed crossed stationary polynomial

Fix \(q=p^j\), \(j\ge2\), \(s=\lfloor j/2\rfloor\),
\(r=\lceil j/2\rceil\). For a character \(\psi\), use
\(\psi(1+p^r z)=e_{p^s}(a_\psi z)\). This is an exact additive
group because \(2r\ge j\). The Gauss sum obtained by grouping
its arguments along this subgroup only sees \(t\equiv-a_\psi
\bmod p^s\), so for a twist \(\xi\) factoring through \(p^s\),
\[
 g_q(\psi\xi)=\xi(-a_\psi)\,g_q(\psi)
\]
whenever \(g_q(\psi)\ne0\). At \(p^j\) with \(j\ge2\) the
nonzero Gauss sums require original primitive characters, or
equivalently \(a_\psi\) a unit; their normalized magnitude is one.

Put \(A=a_\rho,\ B=a_\eta,\ z=a_\chi,\ x=bc/(ad)\).
Inside the complete \(\chi\)-average, partition into the orbits
of these twists. The twist character is evaluated at
\(xz(A+B-z)/[(A-z)(z-B)]\), so the only deep reads that survive
satisfy
\[
 xz(A+B-z)=(A-z)(z-B),\qquad
 (x-1)z(A+B-z)=-AB\pmod{p^s},
\]
with all four Gauss reads units. Consequently the completed
cross kernel has absolute value at most \(p^{-s}\) times the
number of these deep \(z\). For example a unit discriminant
\((x-1)((A+B)^2x-(A-B)^2)\) at odd \(p\) gives at most two
simple roots. More generally if \(\ell=v_p(x-1)<s\), then
\(v_p(AB)=\ell\) is necessary. At depth \(s-\ell\) the
quadratic has discriminant \((A+B)^2+4AB/(x-1)\) with
the quotient interpreted after removing \(p^\ell\).
For odd \(p\) the number of roots of a quadratic with unit leading
coefficient is \(O(p^{\min(v_p(\mathrm{disc}),\,s-\ell)/2})\)
at this reduced depth, and each read lifts at most \(p^\ell\)
times. At \(p=2\) completing the square at depth \(s-\ell+2\)
gives the similar upper bound with an absolute constant.
The case \(x=1\) modulo \(p^s\) and \(AB=0\) there is not
inside this generic bound. Neither this local bound nor its CRT
product is a bound on the signed moment with sparse, coupled
character weights.

## 3. Exact one- and two-axis conductor projections

On \(q=p^j\) abbreviate
\(\mathcal R_q(t)=c_q(t)/\varphi(q)\).
Restrict \(\rho\) to the characters factoring modulo \(p^{h_1}\)
and \(\eta\) to those factoring modulo \(p^{h_2}\), with
\(1\le h_1,h_2\le j\); leave \(\chi\) unrestricted.
In the opened physical kernel substitute the unit Gauss arguments
divided by the actual four inputs as
\((u v w,u v,u w,u)\).
The three character orthogonalities make the kernel exactly
\[
 \mathbb E_{u\in U_q,\ v\in 1+p^{h_1},\ w\in 1+p^{h_2}}
 e_q\big(u(a v w+b v-c w-d)\big).
\]
In detail \(\chi\) first imposes \(z_1 z_4=z_2 z_3\) on the
divided arguments; the two restricted character averages then
enforce the respective congruences of \(v,w\) to one. Normalization
is Haar probability in these three groups.

If \(h_1+h_2\ge j\), the bilinear term in \(v-1,w-1\) vanishes;
summing their two additive cosets yields exactly
\[
  \mathbf1_{p^{j-h_1}\mid S,\ p^{j-h_2}\mid D}\ \mathcal R_q(H).
\]
Taking \(h_1=j\) or \(h_2=j\) gives either single-axis projection.
If \(h_1+h_2<j\), put \(k_0=j-h_1-h_2\). Write
\(v=1+p^{h_1}V,\ w=1+p^{h_2}W\).
The \(W\)-sum requires \(D+a p^{h_1}V\equiv0\bmod
p^{j-h_2}\). In particular \(p^{h_1}\mid D\), and \(V\)
is fixed modulo \(p^{k_0}\). Summing its remaining lifts requires
\(p^{h_2}\mid S\), and the phase is \(H-SD/a=(bc-ad)/a\).
A unit rescaling in the last Ramanujan sum gives the exact
deep switch
\[
  p^{-k_0}\mathbf1_{p^{h_1}\mid D,\ p^{h_2}\mid S}
      \mathcal R_q(bc-ad).
\]
In particular one cannot use the superficial additive mask at
both very deep cuts; the retained defect is genuinely multiplicative.

## 4. Generic invariants reconstruct a real positivity mask

For odd \(p\), require that **all three** crossed invariants have
conductor strictly greater than \(p^{j-d_i}\), where
\(1\le d_i<j\) and each pair satisfies \(d_i+d_k\le j\).
The pair identities above cover every pair of exclusions:
exchange \(c,d\) for the \((\rho,\zeta)\) pair; for
\((\eta,\zeta)\) use the signed permutation \((a,-c,d,-b)\)
with characters \((\chi_1,\chi_3^{-1},\chi_4,\chi_2^{-1})\).
Unit Gauss reflection at the two sign changes cancels the
input signs, leaving the same kernel. The simultaneous
triple exclusion vanishes on characters: the first two tame
top reads imply \(A=B=0\bmod p\), while the third has read
\(2z-A-B\ne0\bmod p\). On the physical support of
\(\mathcal R_q(H)\) the corresponding triple also vanishes,
since \(H=S-2a+D+T\equiv0\bmod p\), \(a\) a unit.
Therefore inclusion--exclusion gives exactly
\[
  \mathcal R_q(H)
  (1-\mathbf1_{p^{d_\rho}\mid S})
  (1-\mathbf1_{p^{d_\eta}\mid D})
  (1-\mathbf1_{p^{d_\zeta}\mid T}).
\]
For \(d_i=1\) this is the all-crossed-primitive case. At \(p=2\)
that case is empty by the top reads of the original primitives;
the odd-prime formula is not extended to it.

On a literal equality \(H=0\), this kernel can be \(+1\)
at every ramified odd prime, although the completed
stationary root count is small in each generic fixed-\(\rho,\eta\)
sector. For a genuine small smooth example,
\(2^m(13,23,17,19)\) has \(S,D,T=2^m(36,-4,-6)\)
and all three primitive-invariant masks pass for every \(p\ge5\)
and every \(j\ge2\), taking \(d_i=1\). This word has a large
common gcd and is already paid in the real trim; it demonstrates
the exact operator identity, not problematic-scale energy.
Thus one cannot multiply the local generic stationary gain into
the unrestricted signed sum. The remaining weighted small modes
require a new coupled estimate *before* these three character
axes reconstruct the original physical orthogonality.


## 5. All deep projective masks are actual physical filters

There is a stronger formulation at the stationary depth itself.
Keep the notation of Section 2 and let \(W(z,A,B)\) be **any**
complex function on \((\mathbb Z/p^s\mathbb Z)^3\). In the full local
expression put it on the actual deep reads of \(\chi,\rho,\eta\),
before completing any of them. The resulting normalized physical
kernel is exactly
\[
 \mathbb E_{u\in U_q} e_q(uH)\,
               W(-u a,-u S,-u D). \tag{*}
\]
To see this Fourier-expand \(W\) on its finite additive group.
A single Fourier monomial is the multiplier
\(\chi(t_1)\rho(t_2)\eta(t_3)\) for \(t_i=1+p^r z_i\).
Opening every Gauss sum and completing \(\chi,\rho,\eta\)
forces the divided Gauss arguments
\((u(t_1t_2t_3)^{-1},u t_2^{-1},u t_3^{-1},u)\).
Because \(2r\ge j\), inversion of these \(t_i\) is exactly linear
in \(p^r\) modulo \(q\). Their exponential is
\(e_q(u[H-p^r(a z_1+S z_2+D z_3)])\).
Fourier inversion in the \(z_i\) gives (*), with no remaining
independent residue assumption.

In particular the unrestricted sum over lifts of
\(u\bmod p^s\) gives zero unless \(p^r\mid H\). When it divides,
the remaining kernel averages \(W(-u a,-u S,-u D)e_{p^s}(uH/p^r)\)
on \(U_{p^s}\). If \(W\) is invariant under simultaneous unit scaling,
(*) is just \(\mathcal R_q(H)W(-a,-S,-D)\). For a single deep vector
mask on a **literal** equality it is \(1/\varphi(p^s)\) if the read
lies on the one actual projective ray \((a,S,D)\), and zero otherwise.
These statements hold at \(p=2\) too. Any stationary discriminant
mask that is homogeneous in the three deep reads likewise reduces to
a physical relation after completing all axes. This is an exact
constraint on prospective signed proofs, not an upper bound on a
weighted character subset: the threshold on \(C(\chi)\) need not be
a function of these three deep reads.

## 6. Arbitrarily deep label cosets: exact support and modulus

There is a finite-group proof at all deeper levels; it does
not require stationary phase, logarithms or an odd prime.
Write \(q=p^j,\ P=p^r,\ 1\le r\le j/2,\ \ell=j-2r\).
Fix the complete three character restrictions
\((\chi,\rho,\eta)|_{1+P\mathbb Z/q\mathbb Z}\), rather
than only their top reads. Each nonempty restriction fibre is
a coset of the group of \(\varphi(P)\) shallow characters
factoring through \(P\). Define \(w_i\in\mathbb Z/P\mathbb Z\)
for the four Gauss characters by
\[
          \chi_i(1+(q/P)t)=e_P(w_i t).
\]
These reads are determined by the fixed deep labels. Write the
first, crossed-product and crossed-ratio reads as
\(z,A,B\) so \((w_1,w_2,w_3,w_4)=(z,A-z,z-B,A+B-z)\).
The fixed-label contribution to the **same normalized physical
kernel** is zero unless
\[
  H\equiv0\bmod P\quad\text{and}\quad
  (z,A,B)\equiv-u_0(a,S,D)\bmod P
\]
for an actual unit \(u_0\bmod P\), necessarily unique. On every
compatible label its modulus is **exactly**
\[
              \frac{1}{\varphi(P)p^{2\ell}}. \tag{6.1}
\]

Indeed grouping the Gauss sum on the smaller subgroup
\(1+(q/P)t\) forces its unit argument modulo \(P\) to
equal \(-w_i\). A shallow twist \(\xi\bmod P\) therefore
multiplies the \(i\)-th Gauss sum by \(\xi(-w_i)\) whenever
the read is primitive; if a read is not a unit, its original
Gauss sum vanishes. Including the actual open physical
input, each shallow twist is evaluated at
\(s_i=-w_i/a_i\bmod P\), with \((a_i)=(a,b,c,d)\).
Completing the three independent shallow twists imposes
\(s_1s_4=s_2s_3,\ s_2=s_4,\ s_3=s_4\) in \(U_P\), hence
\(s_1=s_2=s_3=s_4=u_0\). This is exactly the displayed
compatibility condition, with no independent copy of the
fourth root. On compatible cosets all \(\varphi(P)^3\)
terms agree and have absolute normalized Gauss product one.
Their common prefactor is \(q^2/\varphi(q)^4\), so
\[
 \frac{q^2\varphi(P)^3}{\varphi(q)^4}
   =\frac{1}{\varphi(P)p^{2\ell}}.
\]
At \(p=2,r=1\) the deep subgroup need not be cyclic; the
argument uses only finite-group character restrictions and
the additive law on the smaller subgroup where \(2(j-r)\ge j\).

For a single word with \(P\mid H\), the support has exactly
\(\varphi(P)p^{3\ell}\) deep labels, since the deeper
restriction can be extended from the smaller subgroup in
\(p^\ell\) ways on each axis. The squared mass in these labels
is \(1/\varphi(p^{j-r})\), whereas their absolute mass is
\(p^\ell\). Their **signed** full sum is \(\mathcal R_q(H)\);
in particular \(H=0\) restores one even for arbitrarily
large \(\ell\). Thus the individual numerical decay is
real but cannot be multiplied into the fully completed
energy; correlations between different physical words
in the actual weighted label slices are essential.

An explicit norm check rules out one simple absolute
triangular completion. Let \(q=RM\) up to subpower factors,
with outside rough part \(M\), and put
\(L_*=\prod_{p^j\parallel R}p^{j-2r}\le R\).
The inverse Fourier transform of a Gauss factor along
the twists which factor through \(p^{j-r}\) has sup
\(p^{r-j/2}=p^{-(j-2r)/2}\): additive phase is linear on
the surviving coset modulo \(p^{j-r}\). Including the
whole outside group improves this to \((L_* M)^{-1/2}\).
Multiplication by the Mellin coefficient of a nonnegative
probability stock is convolution by an \(\ell^1\)-norm-one
measure in that dual transform, preserving this sup.
For fixed first character, a single Fourier sup on the
third linked factor, and Cauchy on the other two after
the independent coset averages, cost at most
\((L_*M)^{-1/2}/N\) for a positive distinct stock of size \(N\).
The first-character mean absolute coefficient costs at most
\(N^{-1/2}\). With prefactor \(q^2/\varphi(q)\) in Haar
probability notation this method gives only
\[
              X^{o(1)}\frac{q}{\sqrt{L_*M}\,N^{3/2}} .
\]
For \(R=X^\gamma\) with \(\gamma>1\), \(M=X^\mu\),
\(N=X^{1/3+o(1)}\), the best exponent in this expression
is at least \((\gamma+\mu-1)/2>0\), not the required
\(-7/12-\delta\) for the normalized fourth moment.
This bound assumes injectivity of the low multiplicative
stock moments, which is automatic when \(q>4X\) and the
actual positive roots are at height \(X\). To kill true
off-zero Ramanujan integer shifts with a deep fixed base,
the correct criterion is \(R/\operatorname{rad}R>4X\),
not just \(R>X\); the former holds for the stated
polynomial margin and subpower radical.


## 7. Exact Gram between two physical inputs

Let \(D=q/P\) and \(K_\omega(\mathbf x)\) be the normalized
kernel of Section 6 at deep label \(\omega\) and true unit word
\(\mathbf x=(a,b,c,d)\). For another word \(\mathbf x'\),
write \(H'=a'+b'-c'-d'\). Then
\[
 \sum_\omega K_\omega(\mathbf x)\overline{K_\omega(\mathbf x')}
 =\frac{1}{\varphi(D)}\,
  \mathbf1_{P\mid H,H'}\,
  \mathbf1_{\mathbf x'\equiv\lambda\mathbf x\bmod D}
  \mathcal R_P\left(\frac{\lambda^{-1}H'-H}{D}\right). \tag{7.1}
\]
Here \(\lambda\in U_q\) is any lift of the indicated projective
ratio, uniquely determined modulo \(D\) if it exists. The
argument of \(\mathcal R_P\) is computed modulo \(P\).
Changing the lift does not matter when \(P\mid H'\).

Indeed at intersecting shallow labels the normalized Gauss
products of the two physical words cancel exactly in the
cross product. Write \(s_i=x_i'/x_i\bmod q\).
The weight is
\(\chi_1(s_1)\chi_2(s_2)\overline{\chi_3(s_3)\chi_4(s_4)}\).
It depends on the three projective ratios, which are in
\(1+P\mathbb Z/q\mathbb Z\) on intersecting shallow labels.
Complete the free deep extensions on each of the three axes.
Their differences are the characters of the quotient of the
deep group by \(1+D\mathbb Z/q\mathbb Z\); their orthogonality
is zero unless the three ratios already lie in that smaller
subgroup. This is exactly \(\mathbf x'\equiv\lambda\mathbf x
\bmod D\). Write \(s_i=\lambda(1+D z_i)\), so the common
\(\lambda\) evaluates to one in the quartet and the remaining
shallow phase is \(e_P(-u_0(a z_1+b z_2-c z_3-d z_4))\).
The combination in parentheses is \((\lambda^{-1}H'-H)/D\)
modulo \(P\). Summing \(u_0\in U_P\) gives the normalized
Ramanujan factor. The common squared modulus from (6.1),
the \(p^{3\ell}\) free extensions, and \(\varphi(P)\) shallow
units multiply to \(1/\varphi(D)\).

On literal equalities \(H=H'=0\), the kernel families are
orthogonal across distinct genuine projective classes modulo
\(D\). If \(D>X^2\) at raw height \(X\), projectivity forces
actual rational proportionality by the integer pairwise minors.
Conversely within one projective class of actual equality the
coherent inner product is positive \(1/\varphi(D)\).
This identifies the same-physical-word Gram operator, not a
bound on signed contributions from coefficient-dependent masks.
