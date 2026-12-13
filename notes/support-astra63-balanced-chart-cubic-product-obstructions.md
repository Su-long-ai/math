# Two arithmetic obstructions in one genuine balanced cubic chart

**Two receivers, not a proof of the scalar eighth-moment bound.** The
[original balanced atlas](../checkpoints/original-native-balanced-score-atlas.md)
supplies a generally **partial** chart, with true roots, true nonzero equal
rectangle lags, and the original signed phase. The two results below require
additional structure not supplied by the atlas. Neither result asserts that
large mixed-lag energy forces its hypotheses.

Let \(p\asymp n\) be the native prime, \(h=n^{1/2-o(1)}<p\), and let every
occupied cell of \([1,h]^2\) bear one true integer root \(1\le x_{ij}\le M\),
where \(M\le h^C\) for a fixed \(C\). The chart is proper modulo \(p\):
distinct cells have distinct score residues. For integer representatives
\(c,\alpha,\beta\) with \(\alpha\beta\ne0\bmod p\), write its **exact** lift
\[
 f(x_{ij})=c+\alpha i+\beta j+p z_{ij},\qquad z_{ij}\in\mathbb Z.
\]
Here \(f\) is a fixed integral cubic and \(p\) does not divide its leading
coefficient. The integer rectangle lag is \(p\Delta_i\Delta_j z\).
There is no replacement of an integer lag by a congruence in either result.

## 1. Bounded-degree exact lift profiles on true rows

Fix one row \(i\). For any real polynomial \(P_i\) of degree at most a fixed
\(D\), the number of occupied cells on that row whose **actual integer**
\(z_{ij}\) equals \(P_i(j)\) is
\[
 \ll_{D,\epsilon,C,f} h^{1/2+\epsilon}.
\]
If \(D\le2\), the exponent improves to \(1/3+\epsilon\). The same conclusions
hold with the roles of rows and columns exchanged.

There is nothing to show with only \(D+1\) or fewer hits. Otherwise
interpolation through distinct integer hits shows \(P_i\in\mathbb Q[J]\),
with denominators prime to \(p\): the only denominators in Lagrange
interpolation are products of differences between column indices, of
absolute value smaller than \(p\). Consequently
\[
 Q_i(J)=c+\alpha i+\beta J+pP_i(J)
 \quad\text{reduces to }c+\alpha i+\beta J\bmod p
\]
and is not constant. Consider \(f(X)-Q_i(J)\), made monic in \(X\) by
division by the fixed leading coefficient. All its absolute irreducible
factors can be made monic in \(X\), and all have positive \(X\)-degree:
their leading coefficients in \(\overline{\mathbb Q}[J]\) multiply to \(1\).
An absolute factor not defined over \(\mathbb Q\) has only \(O_D(1)\)
rational points, since every such point is on a distinct conjugate too.
For a rational absolutely irreducible factor of \(X\)-degree \(d\ge2\),
the unequal-box determinant estimate ([Browning–Heath-Brown, equation
(3)](https://arxiv.org/pdf/math/0506497), quoting Heath-Brown's
Theorem 15) gives
\[
 \ll_{D,\eta} M^\eta
       \exp\!\left(\frac{\log h\log M}{\log T_{\rm box}}\right)
 \le O_{D,\eta}(M^\eta h^{1/d}).
\]
Indeed one clears denominators, homogenizes the factor, and uses primitive
points \((1,J,X)\) in the box \((1,h,M)\); \(M\) can be enlarged to \(h\)
if necessary. The maximal occurring monomial weight \(T_{\rm box}\)
is at least \(M^d\). One may choose \(\eta\) small relative to
\(\epsilon/C\).

Finally an absolute factor linear in \(X\) is \(X-R(J)\) with
\(R\in\overline{\mathbb Q}[J]\). If it contains more than \(\deg R+1\)
actual integer hits, interpolation again gives \(R\in\mathbb Q[J]\)
with denominators prime to \(p\). The identity \(f(R(J))=Q_i(J)\)
is impossible modulo \(p\): the left hand side has degree zero
or degree a positive multiple of three, while the right hand side
has degree one. The degree of any such \(R\) is bounded in terms of
\(D\). For \(D\le2\), even over \(\overline{\mathbb Q}\) there is no
linear factor, because \(3\deg R=\deg Q_i\) would be a positive integer
at most two. An \(X\)-cubic with all factor \(X\)-degrees positive is
then absolutely irreducible. This proves both bounds.

In particular \(h^{o(1)}\) supplied bounded-degree exact lift profiles
per row cover only \(h^{3/2+o(1)}\) cells in the entire chart, not a
density-\(h^{-o(1)}\) chart. This result does **not** assume those profiles
are common across rows, but it does assume exact polynomial equations.
It imposes no restriction on a general collection of column offsets.

## 2. A pure-cubic obstruction with arbitrary row and column offsets

Suppose now \(f(x)=a(x+b)^3+c_f\) with fixed rational \(a,b,c_f\),
\(a\ne0\), and \(f\in\mathbb Z[X]\). There is no full occupied product
\(I\times J\subset[1,h]^2\) with
\[
 |I|,|J|\ge h^{1-o(1)},\qquad
 z_{ij}=A_i+B_j+\lambda i j \quad(i\in I,j\in J),\quad \lambda\ne0.
\]
The offsets \(A_i,B_j\) need not be low-degree or come from any smooth
profile. The same proof works if both sizes exceed \(h^{4/5+\epsilon}\)
for any fixed \(\epsilon>0\).

Even if the displayed coefficients are originally real, one nondegenerate
actual rectangle shows that \(\lambda\) is its integer \(z\)-lag divided
by its nonzero integer product of index differences. It has polynomial
height. With one fixed corner, replace the offsets by rational ones
recovered from its actual row and column, whose denominators divide the
denominator of \(\lambda\). Thus the true scores on the product are
\[
 f(x_{ij})=a_i+b_j+Lij,\qquad L=p\lambda\ne0,
\]
with rational offsets of polynomial height and denominators dividing that
of \(\lambda\).

Fix an auxiliary prime \(q\equiv1\bmod 3\), omitting primes dividing the
numerator or denominator of \(L\) and the fixed bad primes of \(f\).
Put \(m_q=|I\bmod q|,\ell_q=|J\bmod q|\); choose one genuine \(i\) per
row residue and one genuine \(j\) per column residue, retaining the entire
product of the chosen actual indices. For each selected \(j\), the
\(m_q\) values \(a_i+Lij\bmod q\) lie in a translate of the image
of \(f\), of size \(s_q=(q+2)/3\). They therefore have at least
\(m_q^2/s_q\) ordered collisions. For different selected \(i,i'\),
the two functions of \(j\bmod q\) have different slopes and collide
at most once. Adding over the \(\ell_q\) distinct column residues gives
\[
 \ell_q m_q^2/s_q\le\ell_q m_q+m_q(m_q-1),\qquad
    \frac1{m_q}+\frac1{\ell_q}\ge\frac1{s_q}+\frac1{m_q\ell_q}
    \ge\frac3{q+2}.
\]

Here is the integer larger-sieve payment, directly for the two sets of
true indices. For any \(B\subset[1,h]\), the product of the distinct
primes dividing \(b-b'\ne0\) is at most \(h\). Sum the logarithm bound
over ordered pairs, use the collision lower bound
\(|B|^2/|B\bmod q|\) modulo each \(q\), and subtract the diagonal.
For every \(Q\ge2\) this gives
\[
 \sum_{q\le Q}\frac{\log q}{|B\bmod q|}
   \le\log h+O(Q/|B|),
\]
the sum being over primes. Apply it to \(I\) and \(J\), with
\(Q=h^\xi\) for a fixed \(4/5<\xi<1\) and \(Q=o(\min(|I|,|J|))\).
On all other primes the trivial \(1/m_q+1/\ell_q\ge2/q\) still
holds. The omitted good-class prime weight
\(\sum_{q\mid\operatorname{num}(L)\operatorname{den}(L)}\log q/q\)
is \(O(\log\log h)\): split at \(\log h\), and use the polynomial
height above for the tail. The fixed bad primes and replacement of
\(3/q\) by \(3/(q+2)\) cost \(O(1)\). The prime number theorem in
the two nonzero classes modulo \(3\), by partial summation, gives
\[
 \sum_{q\le Q}(\log q)(1/m_q+1/\ell_q)
        \ge (5/2+o(1))\log Q>2\log h+o(1),
\]
a contradiction by the fixed gap in \(\xi>4/5\).

An arbitrary partial table need not contain even the product of the
chosen representatives. Thus the column collision lower bound cannot
be substituted into the general atlas argument, even at subpower
density loss. For a general cubic this proof also does not give the
necessary image-size threshold; the proof here uses the exact pure-cube
image. When \(\lambda=0\), all the lag values from this model are zero;
the lemma does not claim an obstruction in that case. Together with
the row test, this removes two concrete structured shapes for genuine
lifts but leaves the arbitrary-partial-table mixed energy open.

## 3. A rational-section bound independent of the native index

The following separate algebraic receiver is useful if genuine rows are
reindexed, so that the coefficient of \(i\) in the native score residue
no longer gives a linear polynomial in the new index. It does not
supply a characteristic curve or a product of rich columns.

Let \(A(U)\in\mathbb Q(U)\), let \(f\in\mathbb Q[X]\) be cubic, and
consider distinct slopes \(s\in\mathbb Q\) for which
\[
       f(R_s(U))=A(U)+sU+b_s,\qquad
       R_s\in\mathbb Q(U),\quad b_s\in\mathbb Q .
\]
If the pole order of \(A\) at infinity is at most one (including
the case of no pole), there is at most one such slope: except for
one cancellation the right hand side has a simple pole, whereas a
pole of a cubic composition has order divisible by three.
Otherwise any nonempty family has pole order \(3m_\infty\) at
infinity, \(m_\infty\ge1\). Every section then has pole order
\(m_\infty\), with the same leading coefficient there because their
leading coefficients are rational and have identical cubes.

At each finite pole of \(A\), over \(\overline{\mathbb Q}\), all
sections have the same pole order \(m_z\), one third of the order
of \(A\); no section has any other finite pole. Set
\(S=\sum_z m_z\). A section's leading coefficient at each such
pole has at most three possible values, since its cube is
prescribed. For two distinct slopes, put \(D=R_s-R_{s'}\).
At a finite pole where these two leading coefficients agree,
\[
 f(R_s)-f(R_{s'})=D\cdot
  \big[a_f(R_s^2+R_sR_{s'}+R_{s'}^2)+b_f(R_s+R_{s'})+c_f\big],
\]
with \(a_f,b_f,c_f\) the cubic, quadratic and linear coefficients
of \(f\). The bracket has pole order \(2m_z\), since its leading
coefficient is \(3a_f\) times the square of the common leading
coefficient. The left side is finite there, so \(D\) has a zero of
order at least \(2m_z\). At a disagreement \(D\) has pole order
\(m_z\). The same common-leading calculation at infinity, where
the difference of the displayed affine terms has a simple pole,
gives a zero of order \(2m_\infty-1\) of \(D\). A nonzero rational
function on the projective line has equally many poles and zeros
counting orders. Thus the weighted disagreement \(d(s,s')\),
with weight \(m_z\) at pole \(z\), satisfies
\[
 d(s,s')\ge2(S-d(s,s'))+2m_\infty-1.
\]

If \(N\) sections have distinct slopes, at every pole the number
of ordered pairs with different symbols is at most \(2N^2/3\)
by Cauchy's inequality applied to its at most three symbol
counts. Sum the last displayed inequality for all ordered
distinct pairs, using this upper bound for the weighted
disagreement. It gives
\[
                N\le 1+\frac{2S}{2m_\infty-1}.
\]
In particular the bound is linear in the degree of the rational
function \(A\), not exponential in its number of poles. The
argument permits arbitrary intercepts and uses no finite-field
genericity condition. It is only a rational-function statement:
actual integer point counts and a common rational score graph
must be supplied separately.
