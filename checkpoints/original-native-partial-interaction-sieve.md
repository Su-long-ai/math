# A tensor-image inverse sieve for partial cubic-score tables

**Proved obstruction on an arbitrary partial chart.** The
[balanced score atlas](original-native-balanced-score-atlas.md)
reduces a genuine excess to exact, nonzero mixed-lift differences.
The high-energy Sidon example there has a bilinear interaction
after removing row and column offsets. Here we exclude that
explanation for **actual** cubic scores, even with arbitrary
coboundaries, missing cells, and total-degree-three interactions.
We do not prove that energy above \(h^{4+o(1)}\) creates such
an explanation. The scalar moment remains **open**.

## 1. Statement

Fix an integral cubic \(f\), \(C>0\), and \(h\to\infty\).
At some cells of \([h]^2\) we have integers \(|x_{ij}|\le h^C\)
with
\[
 f(x_{ij})\equiv c+\alpha i+\beta j\pmod p,                     \tag{1}
\]
where \(p>h\) is prime, \(f\bmod p\) has degree three, and
\(\alpha\ne0\bmod p\). Suppose, on the cells counted,
\[
 f(x_{ij})=A_i+B_j+\Psi(i,j),\qquad
 \Psi(i,j)=a i^2j+b ij^2+d ij.                                  \tag{2}
\]
All offsets and coefficients can be arbitrary real numbers,
the same throughout the counted cells. Assume
\((a,b,d)\ne(0,0,0)\). There is \(c_*>0\), depending only on the
fixed data, such that the number of such cells is at most
\[
 \boxed{\displaystyle h^2
    \exp\!\left(-c_* \sqrt{\frac{\log h}{\log\log h}}\right).}    \tag{3}
\]
No full product, regular holes or prescribed coefficients are
required. The statement is unchanged if pure terms in a polynomial
of total degree at most three are absorbed in the offsets. It also
applies to that model for the **integer lift** \(y_{ij}\) of an
atlas: multiply by \(p\) and restore the affine terms in (1).

When the mixed part vanishes, the same conclusion holds in the
actual proper atlas on a monotone comparable shell. Indeed distinct
cells have distinct score residues. For each two rows, common
columns give pairs of roots with the same nonzero integer score
difference. The cubic divisor bound gives at most \(h^{o(1)}\)
such columns. Double counting gives only \(h^{3/2+o(1)}\) cells.
We do not require this extra hypothesis for (3) with nonzero
mixed part.

## 2. Rationalize and retain rows with many true cells

Suppose the density is \(\rho\) at least the exponential in (3).
There is a complete three-by-three subtable: count triples of
incident columns per row by convexity, and some triple occurs in
at least three rows. For any four corners there,
\[
 \frac{f(x_{ij})-f(x_{i'j})+f(x_{i'j'})-f(x_{ij'})}
 {(i-i')(j-j')}=a(i+i')+b(j+j')+d.
\]
Three affinely independent choices of the two sums rationalize
all three coefficients with numerators and denominators of size
\(h^{O_C(1)}\). Gauge the offsets separately on each connected
component of the incidence graph by setting one offset to zero.
Propagation on a spanning tree uses paths of length at most \(2h\)
and a common denominator. Thus on all counted cells we can write
\[
 L f(x_{ij})=A_i+B_j+\Psi(i,j)                                  \tag{4}
\]
now with integer data of size \(h^{O_{C,f}(1)}\), \(L\ge1\).
Here and below \(A_i,B_j,\Psi\) denote these cleared quantities;
set unused offsets to zero. This operation does **not** change (1).

Keep the rows \(I\) of degree at least \(\rho h/2\).
At least \(\rho h^2/2\) genuine cells remain. Below, weights on
\(i\in I\) are \(1/h\), **not** \(1/|I|\), and all \(j\in[h]\)
have weight \(1/h\). Missing incidences will never be assumed
to satisfy (4).

## 3. Small images and a full-matrix bound

Take sufficiently large primes \(q\equiv1\bmod 3\), avoiding the
leading coefficient, \(L\), and every nonzero mixed coefficient.
The image \(S_q=L f(\mathbb F_q)\) occupies at most \(3q/4\)
residues. To see this, depress and scale to \(X^3+\kappa X\).
For a primitive cube root \(\omega\), distinct equal-image points
satisfy
\[
              (X-\omega Y)(X-\omega^2 Y)=-\kappa.
\]
The coordinate change is invertible, giving at least \(q-1\)
points before removing at most two diagonal points. A fibre of
size \(m\le3\) contributes \(m(m-1)\le3(m-1)\) for \(m\ge1\),
so \(q-3\le3(q-|S_q|)\).

For \(\xi\ne0\bmod q\), the matrix
\[
       K_\xi(r,s)=e_q(\xi\Psi(r,s)),\quad r,s\in\mathbb F_q
\]
has unnormalized Euclidean operator norm at most \(2\sqrt q\).
If \(a,b\ne0\), up to pure terms the phase is
\(P(ar+bs)\), where \(P(t)=t^3/(3ab)+dt^2/(2ab)\).
Permutations and unit diagonal multipliers reduce this to
convolution and reflection; its Fourier eigenvalue magnitudes
are at most \(2\sqrt q\) by the
[Weil polynomial sum bound](https://doi.org/10.1073/pnas.34.5.204)
(the degree is three, prime to \(q\), also after linear twisting).
If either mixed cubic coefficient vanishes, this is a Fourier
matrix pulled back on one side by a nonconstant polynomial of
degree at most two, so the norm is at most \(\sqrt{2q}\).
For a squarefree product \(m\) of selected primes and
\((\xi,m)=1\), the tensor product by CRT therefore gives
\[
                \|K_{\xi,m}\|_{\rm op}\le 2^{\omega(m)}\sqrt m .
                                                                    \tag{5}
\]
The unit-frequency requirement is important.

## 4. Image detection forces actual row-graph collisions

Choose \(t\asymp 1+\log(1/\rho)\) with
\((3/4)^t\le \rho/4\). For any \(t\) distinct such primes in
\[
               h^{1/(4t)}\le q\le h^{1/(2t)},                    \tag{6}
\]
write \(D=\prod q\). On the full \(I\times[h]\) matrix the mass
of entries \(A_i+B_j+\Psi(i,j)\) falling in the CRT image
\(S_D\) is at least \(\rho/2\) by (4); the principal character
contributes at most \(\rho/4\). Put
\[
 Z_m(\xi)=h^{-2}\sum_{i\in I,\ j\in[h]}
                    e_m\big(\xi(A_i+B_j+\Psi(i,j))\big).
\]
Fourier inversion of the image indicator, Cauchy, and normalized
Parseval \(\sum|\widehat{1_{S_D}}|^2=|S_D|/D\le1\) give
\[
 \rho^2/16\le\sum_{1<m\mid D}\ \sum_{\xi\bmod m}^{*}|Z_m(\xi)|^2,
                                                                    \tag{7}
\]
where the star means units. No graph mask is inserted in these
Fourier sums.

Group rows and columns modulo \(m\), using the vectors
\[
 U_\xi(r)=h^{-1}\sum_{i\in I,\ i\equiv r} e_m(\xi A_i),\qquad
 V_\xi(s)=h^{-1}\sum_{j\in[h],\ j\equiv s}e_m(\xi B_j).
\]
Then \(Z_m=U_\xi^{\mathsf T}K_{\xi,m} V_\xi\).
We have \(\|V_\xi\|^2\le 2/m\) since \(m\le\sqrt h\).
Using (5) **before** extending the sum of squared \(U\)-norms
from units to all frequencies gives
\[
  \sum_\xi^{*}|Z_m(\xi)|^2
       \le 2\cdot 4^{\omega(m)}\,m\, h^{-2}
        \#\{i,i'\in I:m\mid i-i',\ m\mid A_i-A_{i'}\}.             \tag{8}
\]
This is a collision statement for the graph of the arbitrary
row offsets, not for the entries conditioned on a successful hit.

Independently sample \(t\) primes with weights
\((\log q)/q\) in (6) and the exclusions above. Their normalizing
sum \(W\asymp\log h/t\) follows by the prime number theorem in
the fixed progression \(1\bmod3\). The excluded product is of
polynomial height, so its removed weight is
\(O_{C,f}(\log h/h^{1/(4t)})\). The probability of a repeated
prime is \(o(1)\). Average (7)–(8) on the distinct event, dropping
the distinctness indicator only in nonnegative upper bounds.
The contribution of \(i=i'\) is \(O(5^t h^{-1/2})\).
For a fixed unequal pair write
\[
 B_{ii'}=\sum_{\substack{q\ {\rm allowed}\\
                q\mid i-i',\ q\mid A_i-A_{i'}}}\log q\le\log h .
\]
For a subset of \(k\) positions the expected multiplier
\(m\,1_{m\mid i-i',\,m\mid A_i-A_{i'}}\) on distinct tuples is
at most \((B_{ii'}/W)^k\), by independence after relaxing to
coordinatewise divisibility. This is at most
\((O(t))^{k-1} B_{ii'}/W\).
Summing the subsets gives
\[
    h^{-2}\sum_{i\ne i'\in I}B_{ii'}\ \ge\ \sigma\log h,\qquad
    \sigma=\exp(-C_1 t\log(2t)),                                  \tag{9}
\]
for a sufficiently large fixed \(C_1\). Here
\(t\ll1+c_*\sqrt{\log h/\log\log h}\); the diagonal is negligible.

## 5. A characteristic polynomial for many rich rows

We include the quantitative step, in the spirit of
[Walsh's characteristic-set inverse sieve](https://arxiv.org/abs/1105.1551),
rather than using a bounded-complexity assertion with a varying
constant. Take \(k=\lceil C_2\sigma^{-2}\rceil\) with \(C_2\)
large depending on the height bounds. For \(c_*\) sufficiently
small,
\[
               k=h^{o(1)},\qquad 4k<h^{1/(4t)}.                   \tag{10}
\]
Indeed \(t^2\log(2t)\) is at most a sufficiently small multiple
of \(\log h\). Sample \(k\) independent uniform indices from
\([h]\); a sample outside \(I\) does nothing. For a target
\(i\in I\) and prime \(q\), the probability per draw of another
row matching its graph class is at most \(2/q\). Thus by (10)
the chance of at least one match is at least half the sum of
the \(k\) single-draw probabilities. Weight covered primes by
\(\log q\), counting each only once and ignoring self-matches.
By (9) some sample gives a total covered weight at least
\(h k\sigma\log h/2\). A target has at most \(k\log h\)
covered weight by the nonzero index differences. Consequently
at least \(\sigma h/4\) targets have weight at least
\(k\sigma\log h/4\).

A nonzero integer polynomial \(P(U,V)\) of degree
\(r\ll\sqrt k\) and height \(\le h^{C_3\sqrt k}\) vanishes
on the selected graph points. Indeed take at least \(2k\)
monomials and coefficients in \([0,h^{C_3\sqrt k}]\);
the evaluations at the at most \(k\) selected points take fewer
vectors than there are choices of coefficients for large enough
\(C_3\), so subtract two choices. At each well-covered target,
\(P(i,A_i)\) is divisible by the product of all its covered
primes, with logarithm at least \(k\sigma\log h/4\).
This exceeds \(\log |P(i,A_i)|\) if that integer is nonzero,
by choosing \(C_2\) large. Thus \(P(i,A_i)=0\) on at least
\(\sigma h/4\) rows, each with at least \(\rho h/2\) genuine
incidences. Some column \(j\) therefore has at least
\(\sigma\rho h/8=h^{1-o(1)}\) distinct true points on
\[
       Q(U,X)=P(U,L f(X)-B_j-\Psi(U,j))=0 .                        \tag{11}
\]
This is a nonzero polynomial since the substitution is nonconstant
in \(X\). Its degree is \(h^{o(1)}\), its coefficient height
at most \(\exp(h^{o(1)})\).

## 6. Uniform curve check and the use of the native prime

We detail why (11) cannot have the asserted hits. This is a
small unequal-box determinant argument; compare
[Heath-Brown's determinant method](https://arxiv.org/abs/math/0405392).
All irreducible factors here are over \(\mathbb Q\), taken
primitive integral. Their degrees are \(h^{o(1)}\) and their
log-heights \(h^{o(1)}\): for the latter substitute
\((U,X)=(z,z^{1+\deg Q})\), preserving coefficients, and use
the univariate bound from the leading coefficient, root bound,
and elementary symmetric functions. There are \(h^{o(1)}\)
factors. An \(X\)-independent factor has at most \(h^{o(1)}\)
row indices.

For an irreducible factor \(R\) of \(X\)-degree at least two,
there are only \(h^{3/5+o(1)}\) possible integer points in
\(|U|\le h,\ |X|\le h^C\). The integer singular points cost
\((\deg R)^2\) by Bézout with a nonzero derivative. For all
others some partial derivative is a nonzero integer of log-size
\(h^{o(1)}\). A common list of \(h^{o(1)}\) distinct primes
\(l\asymp h^{3/5}\) suffices for each such point to be smooth
modulo at least one list member: use more primes than the
uniform bound on distinct prime factors of a nonzero derivative.
For each \(l\) there are at most \(l\deg R\) residue classes on
the reduction, which is not identically zero by primitivity.

In one smooth class use \(2s\) monomials
\(U^aX^b\), \(0\le a<s,\ 0\le b\le1\), for a fixed integer
\(s\) sufficiently large compared with \(C\).
Every \(2s\)-point determinant is bounded in absolute value by
\((2s)!h^{s(s-1)+Cs}\) but divisible by \(l^{s(2s-1)}\).
Indeed at one actual point of the class the unit partial derivative
allows the other coordinate to serve as parameter: recursively
solve for the dependent coordinate as an integral \(l\)-adic
power series in the parameter difference. The recursion divides
only by that unit; uniqueness on the class follows by subtracting
two roots with the same parameter. In the determinant expansion
the powers of the parameter difference must be distinct and
each difference is divisible by \(l\). This gives the stated
triangular exponent. Since
\(3s(2s-1)/5>s(s-1)+Cs\), all such determinants vanish.
A nonzero auxiliary polynomial of \(X\)-degree at most one
therefore vanishes throughout the class. It is coprime to \(R\)
by irreducibility, so there are \(O_s(\deg R)\) points by
Bézout. This proves the uniform estimate.

Finally a primitive factor linear in \(X\) reads
\(V(U)X-W(U)\). If it has more than \(4\deg Q+2\) genuine
hits, \(V\) cannot vanish identically modulo \(p\), since then
\(W\) vanishes at too many distinct indices and primitivity
fails. At the other hits, after excluding at most \(\deg Q\)
zeros of the denominator, (1) gives
\[
 V(U)^3\big(f(W(U)/V(U))-(c+\alpha U+\beta j)\big)\equiv0\pmod p
\]
at more points than its degree. It must be an identity. In
\(\mathbb F_p(U)\) this is impossible: the composite rational
map has degree zero or a positive multiple of three, but the
right side before clearing is affine of degree one. This is
where the actual native score chart, not just an integer matrix,
is essential. Summing all factors contradicts (11) and proves (3).

## Scope and next falsifiable test

The theorem excludes the dense bilinear Sidon counterfeit and all
total-cubic changes to its interaction. A single model of (3)
on each of \(\exp(o(\sqrt{\log h/\log\log h}))\) arbitrary patches
still cannot cover a positive fraction. The proof does not make
arbitrary sparse score tables low rank. In particular large
energy alone has not been shown to create a patch of this size.
An immediate **rectangle** form needs no extra inverse theorem.
Fix a mixed total-cubic profile \(\Psi\) of the integer lifts.
If a proportion \(\varrho\) of all \(h^4\) ordered choices of
two rows and two columns are occupied proper rectangles with
\(\Delta_{\square}y=\Delta_{\square}\Psi\), some first corner
has at least \(\varrho h^2\) such completions. On their opposite
cells \(y-\Psi\) is the sum of a row and column offset, read
from the two adjacent corners and the fixed anchor. Hence (3)
bounds \(\varrho\). This even allows a different profile at each
fixed anchor, since the one-corner argument is deterministic.
In particular a fixed ratio of the true mixed lift to the product
of the two index gaps cannot describe a positive fraction of
rectangles.

The next test is to handle many unrelated profiles without a
union bound or a presumed inverse theorem. For example the
reduced product \(y_{ij}=A_i+B_j+[ij]_m\) with \(m\asymp h\)
has an extra integer carry which cannot just be absorbed into
the offsets in (2).
