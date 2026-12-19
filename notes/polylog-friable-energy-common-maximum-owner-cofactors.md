# Recover two full cofactor legs at a common maximum

19 December 2026 UTC. **Two genuine shape bounds in the rooted
second moment, not a bound on the general seven-root core or a
proof of S01.** Use the actual squarefree frozen stock, macroscopic
height \(H\), and
[common-maximum receiver](polylog-friable-energy-common-maximum-two-copy-tail.md).
We count two original completions
\[
 n=x_i+y_i-z_i,\qquad n>x_i,\qquad
 \gcd(nx_i,y_i z_i)=1,\qquad i=1,2.
\]
The actual largest root is \(n\); the two positive gaps are
\(h_i=n-x_i=y_i-z_i\). A fixed true \(q\mid h_i\) can be retained;
dropping it after selecting the words is only a positive upper
enlargement. For cardinality estimates suppose the same frozen
palette has \(\Psi(Z)\le H^{o(1)}Z^\alpha\) in the indicated
height ranges (any fixed \(\alpha>1/3\) in the general family).
Put \(\ell=\log_H[x_1,y_1,z_1,x_2,y_2,z_2]\), using brackets
for a literal least common multiple.

## 1. Recover three owner factors from the actual two rows

For each prime of these seven squarefree roots assign it to the
factor of its **exact** set of slots. The finitely many factors
are genuine smooth integers. Put \(f\) for the factor private
to \(n\), \(U=n/f\). No prime of \(n\) occurs in any of the
four opposing roots, so \(U\) already divides \([x_1,x_2]\).

In each row choose one of its truly private singleton factors
\(p_i\), for a chosen partner root \(t_i=A_i p_i\). 'Private'
here is relative to **all seven slots**, not just its original
row. One may instead take the actual owner factor with support
\(\{y_i,z_i\}\), if desired. This factor is confined to its
own row as well. Fix all genuine owner factors except
\(f,p_1,p_2\). The original equations become
\[
             U f=\varepsilon_i A_i p_i+c_i,\qquad i=1,2 ,
                                                                 \tag{1}
\]
where the actual signs are fixed and \(A_i,c_i\) are fixed by
the enumerated factors. For a two-blue-slot factor use
\(A_i=(y_i-z_i)/p_i>0\), the difference of the two fixed
cofactors; it need not be smooth. No requirement on a
new invented gap is substituted for the original equations.

Write \(g_i=\gcd(U,A_i)\). A solution requires \(g_i\mid c_i\);
after division the coefficient is invertible modulo \(A_i/g_i\).
Thus the two congruences give at most one class for the **same**
\(f\) modulo \(D'=[A_1/g_1,A_2/g_2]\), and
\[
             U D'=[U,A_1,A_2]                               \tag{2}
\]
prime by prime, including non-squarefree numerical coefficients.
For a singleton \(f\) is a unit at \(A_i\) by its actual
privacy. For a blue-pair factor it is a unit at \(A_i\mid h_i\)
because \(h_i=n-x_i\) and \(\gcd(f,x_i)=1\). More generally
one could divide the gcd of a specified progression residue
and its modulus to obtain a unit progression at the same
ratio of physical length to step. Modulus \(1\), a unit owner
factor, and a negative constant \(c_i\) are harmless.

The same real \(f\le H/U\) now has at most
\(1+H/[U,A_1,A_2]\) progression indices. The genuine divisor
AP cap from the [mixed cubic overlap count](polylog-friable-energy-red-blue-mixed-cubic-overlap.md)
gives \(H^{o(1)}(1+H/[U,A_1,A_2])^\alpha\) choices;
both \(p_i\) are then individually forced by (1).
Writing \(\rho_i=\log_H p_i\), the enumerated joint menu has
exponent \(\alpha(\ell-\rho_1-\rho_2)\): among the true
owner factors only \(f\) does not belong to the six-root
least common multiple. Hence the count of this actual shape
is bounded by
\[
 H^{\alpha\{\ell-\rho_1-\rho_2+
                (1-\log_H[U,A_1,A_2])_+\}+o(1)}.             \tag{3}
\]
All factors may be assigned actual dyadic sizes with a
subpower total number of boxes; there is no new label menu
inside an AP bound. If the \(A_i\)'s are differences, their
computed actual modulus can additionally be filtered in
dyadic boxes, still without enumerating their values separately.

For both singleton choices \(t_i=x_i\), one has
\([U,A_1,A_2]=[A_1,A_2]\), and the exact saving in braces
against \(\ell\) can be written
\[
 \min\bigl(\rho_1+\rho_2,\ 
             \log_H(x_1x_2)-1-\log_H\gcd(x_1,x_2)\bigr).
\]
The second branch can be negative; nothing asserts that the
two actual cofactor sizes saturate the modulus. The savings
come from counting the joint owner menu and solving for
both real cofactors, not from granting arbitrary short
prefixes for free.

**A genuine finite comparison.** At \(H=50000\), \(n=42517\),
take the two triples
\((29315,22533,9331)\) and \((11033,42294,10810)\).
The gaps are \(13202,31484\), all roots are squarefree
with prime factors at most \(61\), and the two words are
cross-coprime. Select \(z_1,z_2\) for the singleton recovery.
Then \(f=61,\ U=17\cdot41,\ A_1=7,\ A_2=10\) and
\(p_1=31\cdot43,\ p_2=23\cdot47\).
The exponent before multiplication by \(\alpha\) in (3)
is \(3.22112\ldots\), whereas the
[old strongest one-or-two-owner recovery](polylog-friable-energy-six-root-support-recovery.md)
on the eliminated six-root word gives \(3.66915\ldots\).
The eliminated word has no proper vanishing signed subsum.
This only demonstrates different nonempty shape coverage.

## 2. A six-root bound that retains the forbidden supports

There is an independent sharpening of the one-equation
bound if \(n\) is eliminated. Before taking the rooted second
moment, retain only original words with all roots
\(\ge H^{1-\epsilon}\), for fixed small \(\epsilon>0\).
Each discarded slot costs at most
\(\mathcal E H^{-\beta\epsilon/4}\) in the first moment
by the mixed fourth-moment Hölder bound at the true
shortened height. Thus a near-extremal first moment still
imposes its genuine squared lower after this cut.

The six-root equality has three positive and three negative
terms. Any proper vanishing signed subsum is paid by
\(O(N(H)E(A(H)))\): a size-two or complementary size-two
subsum gives equal roots; a size-three subsum and its
complement each cost at most \(\sqrt{N(H)E(A(H))}\) by
true sum-row Cauchy. A shared-root case has the same
bound by fixing the shared root and one remaining real
signed four-root target, as in the rooted tail note.
The maximum \(n\) is then determined. In the nondegenerate
part the old rank-one recovery thus applies: \(\Gamma\)
can be at least the sum of the log heights of any two
distinct owner factors whose supports intersect.

Each \(x_i\) forbids \(y_i,z_i\) in its owner support.
Average the linear constraints over exchanging the two
copies and over the two opposing slots within each copy.
This is an averaging of valid **constraints** on one owner's
size profile, not the count of a synthetic averaged profile.
Write \(a,b,c,d,e,f_0,g,h,i\) for the averaged log sizes of
the following respective owner types:
\[
 \begin{array}{c|l}
 a,b&x\text{ singleton},\ \text{opposing singleton}\\
 c,d&\text{same-copy opposing pair},\ x\text{-pair}\\
 e,f_0&x+\text{other-copy opposing singleton or pair}\\
 g,h,i&\text{cross-copy opposing pair},\
           \text{three opposing slots},\ \text{four opposing slots}.
 \end{array}
\]
An \(x\) slot has log height \(A=a+d+2e+f_0\) and an
opposing slot has \(B=b+c+e+f_0+2g+3h+i\). The actual LCM
log is unchanged:
\[
 \ell=2a+4b+2c+d+4e+2f_0+4g+4h+i.
\]
The intersecting-owner bounds give
\[
 13\Gamma\ \ge\ 4(a+d)+2(a+e)+(a+f_0)+6(b+e)
   \ \ge\ 3\ell+A-6B .
\]
Here the last difference is \(6h+3i\ge0\).
Since \(A\ge1-\epsilon,\ B\le1\), the count of that shape
is at most \(H^{\alpha(10\ell+5+\epsilon)/13+o(1)}\).
For \(\alpha\to1/3\) and \(\beta=.748\) this pays
\(\ell<4.0344\) with fixed slack against
\(H^{2\beta-\alpha}\), versus \(3.93818\ldots\) for the
old uniform LCM threshold. The two bounds (3) and this
one can be used by their minimum; neither claims that
near-extremality forces the LCM into their paid region.

The high-private, high-LCM six-root shapes remain. In that
sector (3) may still cost \(H^{5\alpha+o(1)}\). There is
no general upper bound here for the simultaneous smooth
cofactors or for the remaining S01 receiver.
