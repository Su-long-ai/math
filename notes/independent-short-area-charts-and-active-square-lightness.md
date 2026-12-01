# Independent short-area digit charts and active native square lightness

This is a **conditional covering cut** for the true common-depth-two
hexagon source. The charts can have unrelated integer axes and
origins. Lightness refers to the populated actual native residue
classes, not to the occupancy of a geometric line. The
[ordinary carry-free grid inverse](deep-prime-square-intersection-carry-free-grids.md)
does not alone supply this cover; an exact ordinary Sidon-grid
obstruction is given below.

## 1. One chart: the primitive direction and the correct active cap

Let \(A\) have \(n\) actual integer roots of height \(O(M)\).
Use a band of primes \(r\asymp Q\) with fixed positive
polynomial exponent in \(M\). At each \(r\) take the actual
usable subset \(A(r)\subseteq A\) (it may depend on \(r\)),
whose residue classes modulo \(r^2\) have occupancy at most
\(\mu\). The usual regular \(r\)-light set certainly has this
property since an \(r^2\)-class is contained in an \(r\)-class.

A chart for an actual piece \(A_i\) assigns its roots
injective coordinates \((u,v)\) in one integer rectangle
of coordinate diameters at most \(U_i,V_i\), with
\(U_i,V_i\ge1\), such that
\[
 x=x_i^0+B_i u+C_i v,\qquad
          2 U_i V_i<\min_{r\asymp Q} r^2 .                       \tag{1}
\]
Axes and origins can be completely different between
different charts. Assume their integer coefficients have
fixed polynomial height in \(M\), and \((B_i,C_i)\ne(0,0)\).
Only literal actual points in each chart are used.
Write \(n_i=|A_i|\), and \(W_{r,ii}\) for the number of
ordered nonzero \(r^2\)-matched root pairs from
\(A_i\cap A(r)\).

Fix a chart and a prime \(r\) not dividing
\(\gcd(B_i,C_i)\). Any two marked displacement vectors
\(d,d'\) lie in the kernel of the same surjective
linear functional modulo \(r^2\), hence
\(\det(d,d')\equiv0\bmod r^2\).
Its absolute value is at most \(2U_iV_i\), so all
marked vectors lie in one rational direction. If there
are none, the marked mass is zero.
Write this direction as a primitive integer vector \(e\),
up to sign. A true nonzero displacement is \(t e\),
and \(0<|t|\le\max(U_i,V_i)<r^2\) by (1).
Thus \(r^2\mid t(B_ie_1+C_ie_2)\) implies
\[
                     r\mid B_ie_1+C_ie_2\ne0.                   \tag{2}
\]
The nonzero condition holds because \(t e\) joins two
distinct actual roots. One does **not** infer square
divisibility in (2) if \(r\mid t\).
Each fixed primitive direction therefore attaches
only a bounded number of band primes by its real
polynomial-height linear value. The primes dividing
\(\gcd(B_i,C_i)\) also number only a bounded amount
and cost \(O(n_i^2\mu^2)\) in the sum of \(W_{r,ii}^2\),
using \(W_{r,ii}\le n_i\mu\) directly.

For a nonexceptional \(r\) of a fixed primitive direction,
each geometric line in that direction splits into its
active \(r^2\)-cells. If their actual populations are
\(m_{\ell,j}\), then
\[
 W_{r,ii}^2\le
     n_i\sum_{\ell,j:\,m_{\ell,j}\ge2}m_{\ell,j}(m_{\ell,j}-1)^2
           \le n_i\sum_{\ell,j:\,m_{\ell,j}\ge2}m_{\ell,j}^3 .
\]
If a geometric line contains \(m_\ell\) chart points,
the inner sum is at most
\(\min(m_\ell^3,\mu^2 m_\ell)\).
This remains true if the geometric line is large and
only small active residue classes inside it occur.
Summing now over geometrically distinct lines with at
least two chart points costs only bounded multiplicity,
by (2). The standard [Szemerédi–Trotter rich-line bound](https://trotter.math.gatech.edu/papers/38.pdf#page=3)
\(\#\{\ell:m_\ell\ge L\}\ll n_i^2/L^3+n_i/L\)
gives, by dyadic summation below and above \(\mu\),
\[
 \sum_{r\asymp Q} W_{r,ii}^2
                    \ll M^\eta(n_i^3+n_i^2\mu^2).              \tag{3}
\]
For example each dyadic \(L\le\mu\) contributes
\(O(n_i^2+n_i L^2)\) before multiplication by \(n_i\);
each \(L\ge\mu\) contributes
\(O(\mu^2 n_i^2/L^2 + \mu^2 n_i)\).
All occupied active lines have at least two actual chart
points; singleton geometric lines are not included.

In the special \(B_i=q_0^2,C_i=s_0^2\) chart with large
actual square axes, every external \(r\ne q_0,s_0\)
has a non-axis active direction when
\(q_0^2r^2,s_0^2r^2\gg M\): an axis edge would
otherwise have its nonzero true gap divisible by that
product. For non-axis directions of height parameter
\(D=\min(U_i/|e_1|,V_i/|e_2|)\), there are
\(O(U_iV_i/D_0^2)\) directions with \(D\in[D_0,2D_0)\)
and \(W_{r,ii}\ll n_iD\).
This gives the separate elementary bound
\(M^\eta n_i^2 U_iV_i\) on the external part.
The active-cell argument (3) is stronger for present
purposes and also works for unrelated chart axes.

## 2. Crossing chart pieces without a shared coordinate system

Cover the actual inputs by \(J\) charts as in (1),
partitioning into disjoint pieces if they overlap.
For \(i\ne j\) let \(W_{r,ij}\) count ordered pairs
\(x\in A_i\cap A(r)\), \(y\in A_j\cap A(r)\) in the
same **actual** \(r^2\)-residue class. Both roots are
automatically distinct. Partition the cross pairs by
the populations \(a,b\) of the two pieces in this
actual residue class.

On the singleton-side part \(S_{r,ij}\) (at least one
side has population one), \(S_{r,ij}\le n_i+n_j\):
charge each pair to the other side, choosing one side
arbitrarily if both are singleton. The true nonzero
root gap attaches each admissible \(r\), so
\[
   \sum_r S_{r,ij}^2\ll M^\eta n_i n_j(n_i+n_j).                  \tag{4}
\]
This is the reason there is no diagonal charge of
\(Q n_i n_j\).

On the both-rich part \(V_{r,ij}\), Cauchy over the actual
residue cells and \(a^2\le2a(a-1)\), \(b^2\le2b(b-1)\)
give
\[
              V_{r,ij}^2\le4W_{r,ii} W_{r,jj}.                    \tag{5}
\]
No comparison is made between the two charts' geometric
coordinates. Sum over \(r\), followed by Cauchy.
With \(D_i=(\sum_r W_{r,ii}^2)^{1/4}\),
this gives \(\|V_{r,ij}\|_{\ell^2(r)}\le2D_iD_j\).
The diagonal pieces themselves have norm \(D_i^2\).
By (4),
\(\sum_{i,j}\|S_{r,ij}\|_2\ll M^\eta n\sum_i\sqrt{n_i}\).
By (3) and Hölder,
\[
 \sum_i D_i
    \ll M^\eta\sum_i(n_i^{3/4}+\mu^{1/2}n_i^{1/2})
    \ll M^\eta(J^{1/4} n^{3/4}+\mu^{1/2}J^{1/2}n^{1/2}).
\]
Minkowski for \(W_r=\sum_{i,j}W_{r,ij}\) proves
\[
                 \boxed{\ \sum_r W_r^2
                      \ll M^\eta (J n^3+J^2n^2\mu^2)\ }.       \tag{6}
\]

For the genuine depth-two source, expose two real
native contacts at \(r\), then use the binary cubic
difference divisor bound to complete their true nonzero
opposite score and attach the own label to its true
nonzero gap. Thus the total exact six-distinct source
is at most \(M^\eta\sum_r W_r^2\), even with genuine
bounded positive weights. In the critical setting
\(Q=n^{1/2+\beta},\ \mu\ll M^\eta n/Q,\ H\gg
M^{-\eta}n^{3+\varepsilon}\), a cover with
\(J\le n^\jmath\) is ruled out if
\(\jmath<\varepsilon\) and \(2\jmath-2\beta<\varepsilon\),
both with fixed margins. In particular \(J=1\) needs
only the square-scale area in (1), not area \(O(n)\).
This is an upper **under a true cover**, not a proof
that the exact input satisfies it.

## 3. A complete genuine ordinary grid need not have a short-area cover

This obstruction concerns the **ordinary grid inference only**;
it does not assert a high cubic energy source. Take \(0<\beta<1/6\)
fixed, \(Q\asymp n^{1/2+\beta}\) and an odd prime
\(m\asymp n^{1/2-\beta}\). The integer set
\[
 X_0=\{2m j+(j^2\bmod m):0\le j<m\}\subset[0,2m^2]
\]
is Sidon for ordinary two-sums: equality determines the
integer sum of the two indices (no carry from the last
digits), then the sum of their squares modulo \(m\);
their unordered pair is determined over \(\mathbb F_m\)
and the indices are canonical there.
A nonzero digital gap is divisible by at most boundedly
many primes of size \(Q\). Hence the sum of the counts of
residue-colliding distinct digit pairs over these primes
is \(O(m^2)\). By the prime number theorem, two distinct
primes \(q_0,s_0\asymp Q\) can each be selected with
\(O(m^2\log Q/Q)=o(m)\) pairs colliding in its residues.
Deleting one digit from each colliding pair leaves a
Sidon set \(X\) of \(\asymp m\) digits which is injective
modulo both \(q_0,s_0\).

Now use the actual positive roots
\[
                 A_0=1+q_0^2 X+s_0^2 X .
\]
Their height is \(O(Q^2m^2)=O(n^2)\).
The chart is injective, also on the digital sum box:
ordinary equality of two physical two-sums implies
identity of both digital sums, by CRT and
\(4m^2=o(\min(q_0^2,s_0^2))\).
The true \(q_0^2\times s_0^2\) row/column incidence graph
of these actual roots is the complete
\(K_{|X|,|X|}\). At each of the two axes its ordinary
prime-light cap is \(|X|\), by digital injectivity
modulo that prime. If desired enlarge to exactly \(n\)
roots at height \(O(n^2)\) while maintaining caps
\(C n/Q\) at these two primes: greedily avoid all the
classes whose cap has been reached. Each modulus has
only \(O(Q/C)\) saturated classes, and at most \(n\)
actual roots have been previously used. A fixed large
\(C\) leaves allowed integers at every step.
Lightness at all other primes is not asserted here.

Write \(N=|A_0|\asymp n^{1-2\beta}\). The exact ordinary
additive energy satisfies
\[
 E^+(A_0)=(2|X|^2-|X|)^2\ll N^2 ,
\]
because the two individual Sidon two-sum equations are
independent. Now any true integer rank-two box of area
\(O(Q^2)\), with **arbitrary** actual axes, has ordinary
two-sum support of size \(O(Q^2)\).
If \(J\) such boxes cover a positive proportion of \(A_0\),
make their covered parts disjoint of sizes \(b_i\).
Cauchy in their actual two-sums, then summation over
their disjoint ordered quadruples, gives
\[
 E^+(A_0)\gg Q^{-2}\sum_i b_i^4
                       \gg \frac{N^4}{Q^2 J^3}.
\]
Thus \(J\gg (N^2/Q^2)^{1/3}\asymp n^{1/3-2\beta}\).
This remains an obstruction even for a fixed fraction
of an exact complete ordinary cross-cell component,
but it makes no claim about the exact scalar score
equations or weights that the full source imposes.

[Exact arithmetic checks](../experiments/independent_short_area_square_chart_checks.py)
test the primitive (not necessarily square) divisor,
active-versus-geometric occupancy, genuinely crossed
different chart axes, singleton and both-rich parts,
and a finite ordinary Sidon-grid energy identity.
