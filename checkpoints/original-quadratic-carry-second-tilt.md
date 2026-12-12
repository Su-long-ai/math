# Two tilted readings at height above \(K^{39/10}\)

**Conditional full-moment bound for regular unrelated rows, not the unrestricted target.**
Assume the fixed integral cubic \(f\), at most \(K\) raw rows of length
at most \(K\), own-offset regularity (1), and arbitrary complex weights
of the [short-slope amplitude theorem](https://github.com/Su-long-ai/math/blob/455e0557/checkpoints/original-short-slope-common-pitch-amplitude.md).
If all retained roots satisfy \(|x|\ge K^{39/10}\), then
\[
        \int_{\mathbb T}|F(\theta)|^8\,d\theta
                    \ \ll_{f,\epsilon}\ M^\epsilon K^{52/5-1/100}.       \tag{1}
\]
As there, a sufficiently small fixed exponent in the own-offset
regularity premise suffices for each desired height loss. For a fixed
\(\epsilon\), if \(K^{16}\le M^\epsilon\) the trivial bound suffices;
otherwise \(M\le K^{16/\epsilon}\), so the arbitrarily small height
losses can also be taken arbitrarily small in powers of \(K\). The gain
over that theorem on this higher shell is small but fixed. Nothing
here supplies such a cover from arbitrary sparse inputs, or treats
large own-row singular conductors.

The ordinary short tilted slope is paired with a second, quadratic
*integer* reading. No real or modular quadratic Weyl inverse is
needed on the selected window: three sufficiently close genuine
readings determine a rational quadratic with no net wrap, and all the
other genuine readings then bound its leading coefficient.

## 1. Local interpolation without wrap

For a quadratic \(P\) with integer coefficients modulo \(Q\), suppose
there are at least \(U\ge 6\) integers in a window of length \(T\ge U\)
where \(P(t)\) has an integer residue of absolute value at most \(A_0\).
Write \(\rho=U/T\). If
\[
          Q\ \gg\ A_0(\rho^{-1}T^2+\rho^{-2}T+\rho^{-3}),                \tag{2}
\]
with a sufficiently large absolute constant, there are a positive
integer \(\ell\ll\rho^{-3}\) and an integer \(z\) such that
\[
       \ell [t^2]P\equiv z\pmod Q,\qquad
                              |z|\ll \ell A_0/U^2.                       \tag{3}
\]
Indeed there are three consecutive hits in an interval of length
\(O(\rho^{-1})\) (sum the gaps over the ordered hits).
Use the first as origin and call the other displacements \(d,e\),
\(0<d<e\). Interpolate on those three hits with the positive integer
\(\ell=de(e-d)\). No modular inverse of \(\ell\) is taken. The
coefficients of \(\ell P\) have actual integral representatives
\(z_2,z_1,z_0\) bounded respectively by
\(O(A_0\rho^{-1}),O(A_0\rho^{-2}),O(A_0\rho^{-3})\):
for example
\[
 z_2=d(P_e-P_0)-e(P_d-P_0),\qquad
 z_1=e^2(P_d-P_0)-d^2(P_e-P_0),\qquad z_0=\ell P_0,
\]
where \(P_0,P_d,P_e\) denote the genuine bounded residues.
Under (2), the real polynomial \(z_2t^2+z_1t+z_0\) on the whole
window lies in \((-Q/2,Q/2)\). At the original hits it must
therefore lie in \([-\ell A_0,\ell A_0]\); the latter interval fits
as well by (2). The real quadratic sublevel set is a union of at
most two intervals of total length \(O(\sqrt{\ell A_0/|z_2|})\)
when \(z_2\ne0\), by completing the square. This proves (3), also
including \(z_2=0\). The claim concerns the actual hits, not a
filled interval of hypothetical small residues.

## 2. Genuine long fibres and their second reading

Use the terminal descent and notation of the cited theorem, on a
same-sign shell \(N\le |x|<2N\). Thus \(m\) is the terminal modulus,
\(m_0\) the number of terminal roots, \(r\) the first retained point
of one inherited row, and \(mD\) its physical stride. Root
multiplicity across terminal classes stays \(\mathcal L\), where
\(\mathcal L\) denotes losses absorbable in an arbitrarily small
power of \(M\). Use one chunk per inherited row, taking its index-span
bound \(H\le K\), shortened as necessary so that
\(mDH\ll_f N\) (recenter at its first retained root; singletons
are harmless). We can also take \(H\le\mathcal L K/m\) after
descent, as in the cited proof. Regularity gives
\[
       \gcd(D,L(r)B(r)),\ \gcd(m,D)\le\mathcal L,\qquad
       L=f',\quad B(x)=3ax+b .
\]

We refine the definition of \(E_i(U)\) in that proof. Keep only the
regular complementary roots actually appearing in a proper row-word
fibre that has more than \(\mathcal L U\) distinct feasible
\((y,h)\) points, at fixed three other regular complementary roots,
and in the same last-root residue class of the strip argument.
The feasible points require the genuine score equation and actual
proper tested words: the lattice is only a container, not a
replacement stock. This definition is nested in \(U\). After deleting
this set against a test, there are at most \(\mathcal L U\)
remaining points per residue; the proof of the truncated test (7)
there is unchanged. It is enough to use it for large \(U\); all the
scales below have \(U\ge K^{.399}\). The direction certificates (4)
of that proof still hold for every exceptional root.

For a long fibre the true equation implies the *full* congruence
\[
       L(y_0)t-L(r)(h-h_0)\equiv0\pmod{mD},\qquad y=y_0+mDt.            \tag{4}
\]
Indeed subtract at \((y_0,h_0)\), expand on the literal step \(mD\),
and divide by it; all higher terms are multiples of \(mD\).
This is stronger than requiring only modulus \(D\), and its lattice
determinant is no smaller than \(D/\mathcal L\) by own-row
regularity. Since \(H^3\le\mathcal L N/m\), the real strip still has
only subpower many points unless it has rank one, as in the original
proof. A vertical direction still pays only the subpower exception:
if \(u=0\) its \(v\) has size at least \(D/\mathcal L\), while the strip
permits \(|L(r)v|\ll N mD H^2/U\).

Use the primitive nonvertical direction \((u,v)\) in this genuine
lattice on the line, so all its actual points are parametrized by
integers \(j\),
\[
             y=y_a+mDuj,\qquad h=h_a+vj .
\]
We can take \(u>0\), \(|u|,|v|\ll_f H/U\), and the actual parameter
window has length \(T\ll_f H/u\). The bounds for direction (4) of the
cited amplitude proof follow from the span of the actual points, and
continue to hold after moving the reference point to any other hit.
Write \(A=a mD\). Along this line the true moment equation, after
division by \((mD)^2\), is
\[
        B(r)q_j+A(c'_j-u^3j^3)=P_0+P_1j+B(y_a)u^2j^2 .                \tag{5}
\]
The linear coefficient \(P_1\) is integral by the full congruence (4).
The same holds for \(P_0\) with an actual starting point. The adjusted
third moment \(c'_j-u^3j^3\) has size \(O_f(H^3)\) after choosing the
parameter origin at a genuine point of the window.

Let \(g=\gcd(B(r),A)\le\mathcal L m\). Choose a residue class of \(j\)
modulo \(g\) with at least \(U/g\) hits. Substituting
\(j=j_0+g t\), divide the right side of (5) by \(g\) on this class,
and reduce modulo \(|B(r)|/g\). The coefficients are integral: the
constant is divisible by \(g\) at any hit, and each nonconstant
coefficient has an explicit factor \(g\). Invert \(A/g\) in this
modulus. We obtain a quadratic as in §1 with
\[
     Q=|B(r)|/g,\quad A_0\ll H^3,\quad
     U'\gg U/g,\quad T'\ll H/(ug)+1 .
\]
For the dense short directions used below, (2) is satisfied. Applying
(3) and multiplying back proves a genuine integer relation
\[
           \ell u^2 B(y)\equiv a mD z\pmod {|B(r)|},\qquad
           1\le\ell\ll\mathcal L m^2\rho^{-3},
           \qquad |z|\ll_f\mathcal L\ell H^3/U^2 .                       \tag{6}
\]
Here \(\rho\gg Uu/H\), and the effective \(\ell\) includes the factor
\(g^2\) from substituting \(j_0+gt\). The density on that residue
class does not lose a factor \(g\), since its window is shortened by
the same factor. Initially (6) is for the reference \(y\) in that
class. To transfer it to any genuine \(y\) on the line, the change
in \(B(y)\) is \(3amD u\Delta j\); change \(z\) by
\(3\ell u^3\Delta j\). Its size is \(O(\ell H u^2)\), within the
bound of (6). Thus it is valid for every genuinely exceptional
\(y\), not only for one selected residue class.

## 3. Count the refined exceptional cover

Put \(s_1=H/U\), \(\delta=1/100\), \(\mu=4\delta/3\), and
\(\eta=8\delta/3\). For now suppose
\[
 K^{2/5-\delta}\le U\le K^{2/5+\delta/2},\qquad m\le K^\mu,
                      \qquad N\ge K^{39/10}.                               \tag{7}
\]
All estimates below allow \(\mathcal L\) factors. Write \(U=K^\xi\).
For slow certificates \(u\le C_f s_1 K^{-\eta}\), no second reading
is needed. On a dyad \(u\asymp U_0\), the cover for the ordinary
direction has at most \(\mathcal L s_1 U_0\) common-pitch rows of
length \(O_f(1+K^2/(U U_0))\): keep the whole real interval for each
residue, and use \(\sum_{u\asymp U_0}\gcd(D,u)\le\mathcal L U_0\).
The latter follows by summing over divisors of \(D\).
After assigning each actual root to one available certificate, use
the common-pitch theorem and Minkowski over the logarithmically many
dyads. The slow part has eighth moment at most
\[
          \mathcal L m_0^4
                \max\{ K^{4-4\xi-2\eta}, K^{3-2\xi}\}.                  \tag{8}
\]

For the remaining directions, \(u\gg s_1 K^{-\eta}\), so
\(\rho\gg K^{-\eta}\) and \(T'\ll\mathcal L K^{\xi+\eta}\).
Put \(e=\log_K m\) and \(\gamma=\log_K N\).
Since \(H\le\mathcal L K/m\), the largest term on the right of (2)
is at most \(\mathcal L K^{3-3e+2\xi+3\eta}\le
\mathcal L K^{3.89-3e}\), whereas \(Q\gg_f\mathcal L^{-1}K^{3.9-e}\).
Thus the hypothesis holds. Keep \(\ell\le\mathcal L m^2 K^{3\eta}\)
from (6); this power of \(m\) will cancel in the strip width.

Put \(\kappa=3ac-b^2\). By (6) there is an integer \(j_0\) with
\[
           B(r)j_0=\ell u^2 B(y)-a mD z .
\]
Here \(j_0\) is a new quotient, not the parameter of the original
line. For fixed \(u,\ell\), use \(3aL(y)=B(y)^2+\kappa\) and the
forward direction congruence and error in (4) of the cited amplitude
theorem. They give
\[
 \begin{split}
   B(r)^2j_0^2&\equiv\ell^2u^3(3a vL(r)-\kappa u)\pmod D,\\
   \left|j_0^2-\ell^2u^3(3a vL(r)-\kappa u)/B(r)^2\right|
        &\ll_f E,\qquad E=\mathcal L\ell^2 (mD/N)\,H s_1^4 .           \tag{9}
 \end{split}
\]
For the inequality, the first differencing term is
\(O_f(\ell^2(mD/N)u^3 H^2/U)\).
The other terms when squaring are at most constants times
\(\ell^2(mD/N)u^2 H^3/U^2\) and
\(\ell^2(mD/N)^2 H^6/U^4\). Use \(u\ll H/U\)
and \(mDH\ll_f N\). This proves the claimed width
without independent randomness of the two readings.

The integer pairs \((v,j_0^2)\) lie in an affine lattice of determinant
at least \(D/\mathcal L\) by \(\gcd(D,B(r))\le\mathcal L\).
Keeping \(H\le\mathcal L K/m\), the powers of \(m\) cancel in
\(\ell^2(mH/N)(H/U)^4\). In particular,
\[
 E/D\le\mathcal L K^{6\eta+5-\gamma-4\xi}\ll K^{-0.30+o(1)},\quad
 E s_1/D\le\mathcal L K^{6\eta+6-\gamma-5\xi-e}.
\] Split the \(v\)-range
into \(O(1+\mathcal L E s_1/D)\) intervals so that each real strip
piece has area below half the lattice determinant. Its integer
points are collinear. A vertical line has at most one distinct
\((v,j_0^2)\) point, since its second coordinate moves in steps at
least \(D/\mathcal L\). A horizontal line has at most one too:
the step of \(v\) is at least \(D/(\mathcal L\ell^2u^3)\) by
\(\gcd(D,L(r))\le\mathcal L\), and the real strip gives
\(v\)-range \(O_f(E/(\ell^2u^3))\).
For any other line, the possible values \(j_0^2\) are squares in a
rational affine function of the integer \(v\). On a \(v\)-interval
of length \(J\), there are \(O(\mathcal L(1+\sqrt J))\) of them:
clear denominators to \(c j_0^2=A'+B'v\) with \(B'\ne0,c>0\),
and discard an empty class if necessary. Then \(j_0^2\) lies in
one residue modulo \(B'/\gcd(B',c)\); the square roots of this
congruence occupy \(\mathcal L\) classes of pitch at least
\(\sqrt{|B'|/\gcd(B',c)}\), by local factorization or completing
the square. The real \(j_0\) interval on either sign has length
\(O(\sqrt{|B'|J/c})\). The coefficients have polynomial height
by using two actual integer points to determine the line.
Thus for fixed \(u,\ell\) the number of \(v\)'s in (9) is
\[
     \ll\mathcal L\!
       \max\!\left\{K^{(1-e-\xi)/2},
                     K^{(7-\gamma-6\xi+6\eta-2e)/2}\right\}.             \tag{10}
\]
Indeed summing \(1+\sqrt J\) over the strip intervals costs
\(\mathcal L(1+E s_1/D+\sqrt{s_1(1+E s_1/D)})\);
as \(E/D\ll1\) and \(s_1\gg1\) on a long line, the last term suffices.

For each surviving \(u,v\), the original first strip direction covers
the corresponding \(y\)'s by \(\mathcal L\,\gcd(D,u)
(1+H/(uU))\) rows of pitch \(mD\) and length \(H\),
irrespective of the additional \(j_0\) value. In the remaining
range \(H/(uU)\ll K^\eta\). Sum these covers using (10), the
effective \(\ell\) menu \(\mathcal L K^{3\eta+2e}\), and
\(\sum_{u\ll s_1}\gcd(D,u)\le\mathcal L s_1\). This gives at most
\[
 R_{\mathrm{fast}}\le \mathcal L K^{
      \max\{3/2-(3/2)\xi+4\eta+e/2,\;9/2-\gamma/2-4\xi+7\eta\}}
               \ \le\ \mathcal L K^{353/300}.                           \tag{11}
\]
Their common-pitch eighth moment is at most
\(\mathcal L m_0^4 K^{353/150}\), using \(H\le K\).
This counting uses a union of all possible certificates, not a uniform
choice of a witness on unseen roots.

## 4. Original signed integration

Use the last-large-mask selection and angle-wise Hölder (8) of the
cited amplitude theorem with the refined masks and base
\(V=K^{2/5-\delta}\). The truncated mixed bound at \(U\) remains
\(\mathcal L(H^2m_0^2+Um_0^3)\); insert the new mask bounds only
in the first factor of that Hölder estimate. In a terminal class
there are at most \(K\) chunks (one per inherited row), so the
normal term after absorption costs exponent \(10+2/5-\delta\)
on putting \(m_0=K^2\) for exponent computation. The summation
over terminal classes is literal: all moment products retain
their \(m_0\) powers, and \(\sum_*m_0^k\le\mathcal L K^{2k}\)
applies to each after splitting the two terms in the mixed bound.

If \(m\ge K^\mu\), the old mask estimate with
\(H\le\mathcal L K/m\) already gives the second exponent
\(11.5-3\mu-(11/4)(2/5-\delta)=10.4-1.25\delta\).
For \(U\ge K^{2/5+\delta/2}\) the old estimate at those thresholds
costs at most \(11.5-(11/4)(2/5+\delta/2)
=10.4-1.375\delta\); the yet larger thresholds decrease
geometrically, as in the cited proof. In (7), the first expression
in (8) costs at most \(11.5-(11/4)\xi-(3/2)\eta
\le10.4-1.25\delta\). The second costs
\(10.75-(5/4)\xi\le10.25+1.25\delta\).
The rich mask costs at most
\(1+6+(3/4)(353/150)+(6+2/5+\delta/2)/4=10.36625\).
All are below \(10.4-\delta\). As in the earlier proof, delete
no union of signed palettes, and remove weights only inside a
full-circle nonnegative mixed test. Assemble shells and terminal
losses and absorb all auxiliary powers of \(M\) in \(M^\epsilon\).
This proves (1).

[Finite check](../experiments/original_quadratic_carry_second_tilt.py):
a true affine cubic word, integer interpolation without a field
inverse, a composite gcd division, and the two successive congruences.
It tests executable algebra and not the asymptotic bound.
