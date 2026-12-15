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
