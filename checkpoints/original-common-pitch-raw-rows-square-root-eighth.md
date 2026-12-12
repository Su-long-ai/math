# Common-pitch raw rows: the whole scalar eighth moment at the square-root endpoint

**PROVED. No density, near-unit, prime, or supplied-score-host hypothesis.**
Let \(f(t)=a t^3+b t^2+c t+e\in\mathbb Z[t]\) be fixed with \(a\ne0\).
Let \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\ge1,\ M\ge2\), and
\(F(\theta)=\sum_{x\in X} w_x e(\theta f(x))\), where \(|w_x|\le1\).
Suppose that \(X\) is covered by \(R\ge1\) raw arithmetic rows
\[
               a_j+D[0,K-1],\qquad 1\le j\le R,
                      \quad K,D\in\mathbb Z_{>0}.
\]
The offsets are arbitrary; the rows may overlap, have holes, have distinct
or identical residues modulo \(D\), or overlap in physical range. The
pitch is **common**, possibly highly composite. Then
\[
             \boxed{\quad \int_{\mathbb T}|F|^8
                      \ll_{f,\epsilon} M^\epsilon n^4 R(R+K).\quad}          \tag{1}
\]
In particular \(R^2+RK\le n M^{o(1)}\) gives the **target fifth scale**
for that whole input, including arbitrary offsets and carries when
\(R,K\asymp\sqrt n\). More generally one may sum eighth norms over a subpower
number of such covers. For an arbitrary family of *unrelated* pitches the
[previous fourth-measure test](original-arbitrary-pitch-raw-rows-scalar-fourth-test.md)
continues to apply. We do not prove (1) for unrelated pitches or the
unrestricted \(n^5\) estimate.

Unlike the [ordinary footprint estimate](../notes/ordinary-linear-footprint-global-eighth.md),
(1) does not require a small global sum or difference set. The distinctive
point is to **keep the short-range and congruence support of the nonzero
second differences when testing the fourth scalar measure**. Counting only
the number of raw gaps without this restriction loses an extra factor of
the number of rows. The underlying mixed rectangle is the same as in the
[raw-energy argument](../notes/original-hereditary-raw-energy-diffusion.md);
the conductor below uses all Taylor coefficients, not just a generic
derivative or good reduction.

There is also a version **with no common pitch at all** if the two relevant
quantities can be read directly from the data. Let \(Q\ge1\) be any
integer and \(W_0>0\) any real width. Partition \(X\) by
\[
       (f(x)\bmod Q,\ \lfloor (f(x)-s)/W_0\rfloor)
\]
for any origin \(s\), and let \(R_0\) be the number of occupied cells.
Let \(H_0\) count the **distinct nonzero raw differences** \(x-y\) inside
cells, in the union over all these cells. Then
\[
                 T_8\ll L n^4 R_0(R_0+H_0),                               \tag{1a}
\]
where \(L\) denotes an arbitrarily small height power. It is the number
of *different* lags, not the number of pairs. There is no rank or
injectivity condition on this score partition.

## 1. An exact conductor for the common pitch

Use the notation \(L\) for a factor \(O_{f,\epsilon}(M^\epsilon)\) with
arbitrarily small positive exponent, changing as needed. If \(D>2M\),
each row holds at most one root, so \(R\ge n\), and \(T_8\le n^4 T_4\ll
L n^6\) suffices. Here and below \(T_j=\int |F|^j\); the fourth-moment
bound also follows on each monotone tail from the nonzero binary difference
divisor estimate. Hence assume \(D\le2M\).

For integer \(r\) put
\[
             G(r)=\gcd\bigl(f'(r),D(3ar+b),D^2 a\bigr)>0.
\]
This positive divisor of \(|a|D^2\) is constant on \(r\bmod D\):
the coefficients of the nonconstant part of \(f(r+Dt)\) have common
divisor \(D G(r)\), unchanged under integer translation of \(t\)
by the binomial theorem in both directions. Thus for \(x\equiv r\bmod D\),
\(f(x)\equiv f(r)\bmod DG(r)\).

For fixed \(G\) and any integer \(v\), the congruence
\[
              G(r)=G,\qquad f(r)\equiv v\bmod DG                            \tag{2}
\]
has at most \(3^{\omega(D)}\) possible classes \(r\bmod D\).
Indeed fix \(p^d\Vert D\) and \(g=v_p(G)\). The constant coefficient of
\(f(r+p^d t)-v\) has valuation at least \(d+g\), while among its three
nonconstant coefficients the minimum valuation is exactly \(d+g\).
The polynomial has a root in the closed unit ball of
\(\overline{\mathbb Q}_p\). Otherwise, by factoring over that field,
all roots have absolute value larger than one, so that the constant term
has strictly larger absolute value than every nonconstant coefficient
(each term in such a coefficient omits at least one root). This is
impossible. Hence the closed \(p\)-adic ball \(r+p^d\mathcal O\), with
\(\mathcal O\) the valuation ring of the algebraic closure, contains a
root of \(f(t)-v\). Distinct residues give disjoint balls. There are at
most three, and the Chinese remainder theorem proves the assertion.
In particular this works at ramified residues and for arbitrary primes
including \(2,3\). Both the number of profiles \(G\) and
\(3^{\omega(D)}\) are \(L\) by the divisor bound.

## 2. Natural cells and a restricted mixed rectangle

Remove the \(O_f(1)\) bounded roots and partition the rest into dyadic
same-sign shells \(|x|\asymp N\) on each of which \(f\) is monotone
and \(|f'|\asymp_f N^2\) throughout the enclosing interval.
In each shell fix one profile \(G\). Use the natural cells
\[
                  (\lfloor x/(KD)\rfloor,\ x\bmod D).
\]
Each original row intersects at most two cells, irrespective of how
the original covering was given. Group the occupied cells dyadically
by their number of retained roots. Work with one such group, having
\(r\le2R\) cells and \(m\) total roots, and denote by \(B\le 2m/r\)
the largest cell occupancy. Write \(F\) for its sum and \(F_C\)
for a cell sum. Absolute constants in this proof are independent
of \(N,D,K\) and the offsets.

For a nonzero integer \(h\), let
\[
 J_h(\theta)=
    \sum_{\substack{x,x+h\ \text{in the group}\\
                    \text{in the same natural cell}}}
    w_{x+h}\overline{w_x}\, e\big((f(x+h)-f(x))\theta\big).
\]
Only \(0\ne h\in D[-K,K]\) occur. Cauchy twice gives the pointwise bound
\[
 \begin{split}
 |F|^2&\le r\sum_C |F_C|^2
          =r\left(\sum_x |w_x|^2+\sum_{h\ne0}J_h\right),\\
 |F|^4&\le 2r^2\left(m^2+2K W\right),\qquad W=\sum_{h\ne0}|J_h|^2 .          \tag{3}
 \end{split}
\]
The frequency of a term of \(W\) is
\[
 \ell=(f(x+h)-f(x))-(f(y+h)-f(y))
              = h(x-y)\big(3a(x+y+h)+2b\big).
\]
For \(\ell\ne0\), the three signed divisors determine \(h,x-y,x+y+h\),
hence \(x,y\); the absolute coefficient is \(O(L)\).
At zero the last factor is nonzero on our shell, since \(x+h\)
and \(y\) have the same sign and are large. Thus \(x=y\), and the
absolute coefficient is at most \(mB\). Crucially, **all** these
frequencies satisfy
\[
                    DG\mid\ell,\qquad |\ell|\ll_f N^2 KD,                  \tag{4}
\]
because each chord separately is between roots in one cell, with the
same conductor, and has that physical width. The two chords need not
come from the same cell.

## 3. Pair with the original measure, without smoothing the equation

For any prescribed three of the four actual roots in a term of \(|F|^4\),
condition (4) on its frequency puts \(f(x_4)\) in a prescribed residue
modulo \(DG\) and a prescribed real interval of length \(O_f(N^2KD)\).
Monotonicity and the derivative lower bound put \(x_4\) in an interval
of length \(O_f(KD)\). By (2) this leaves at most \(L\) residues modulo
\(D\), hence at most \(O_f(LB)\) actual roots across natural cells of the
group. The sum of the absolute Fourier coefficients of \(|F|^4\) in (4)
is therefore at most \(L m^3 B\).

For clarity, the zero coefficient separately is at most \(L m^2\):
a nonzero difference \(f(x)-f(y)\) has at most \(L\) representations
by first choosing \(x-y\) as a signed divisor then solving a quadratic,
and a zero difference on this shell requires equality. Consequently
\[
            \int |F|^4 W\ll L(m^2 mB+m^3 B)\ll Lm^3B .
\]
Multiply (3) by \(|F|^4\), integrate, and use \(B\le2m/r\) to get
\[
              T_8\ll L r^2(m^4+K m^3B)
                      \ll L m^4 r(r+K).
\]
There are \(L\) groups (including the bounded initial segment).
Summing their eighth norms by Minkowski, then raising to the eighth power
and absorbing subpower losses, proves (1). The argument used coefficient
majorants only for upper bounds; \(J_h\) itself need not be positive.

Two variants are worth specifying. First, the \(2K\) in (3) can be
replaced by the actual number of distinct nonzero raw gaps within the
natural cells, or any upper bound for their union on the original set;
the physical width \(KD\) in (4) is unchanged, so (1) holds with this
gap count in place of \(K\) on the right. Second, to prove (1a),
start directly from the score cells, dividing into the same sign shells
and load classes but using **no** conductor split. In (3) use \(H_0\)
in place of \(2K\). Every lag of \(W\) now belongs to \(Q\mathbb Z\)
and has absolute value at most \(2W_0\), because each of its two
chords lies in one score cell. Given three complementary roots, the
remaining score belongs to one residue and an interval of length
\(4W_0\), hence to at most six cells regardless of the arithmetic of
\(Q\). All estimates then hold with \(r\le R_0\) and this same load bound.
When \(H_0=0\), use \(W=0\) in (3).

## 4. Above the cell-diagonal threshold, and deletion from the original stock

Without requiring \(R\le\sqrt n\), for every \(\epsilon>0\) one has
\[
         \int_{\{|F|\ge C_{f,\epsilon} M^\epsilon\sqrt{nR}\}}
                        |F|^8\ll_{f,\epsilon} M^\epsilon n^4 RK .           \tag{5}
\]
Indeed, in each group, at \(|F_{\rm group}|^2\ge2rm\) the first line
of (3) implies \(|F_{\rm group}|^4\le 8r^2 K W\). Pair as before, using
positivity of \(W\) and \(|F_{\rm group}|^4\) to remove the band on the
right. This costs \(L m^4 r K\). On the band of (5) at least one
group of the full partition has modulus at least the full modulus
divided by the number of groups and therefore clears its own threshold.
Bound by that group's eighth power times the eighth power of the number
of groups and sum. Bounded initial roots cannot carry this band, and
\(D>2M\) makes it empty after increasing the constant. The same argument
applies to (1a) with \(R_0,H_0\) instead of \(R,K\). This identifies
the part not paid by \(RK\) alone: a large number of short rows may
still leave room in the middle amplitudes.

There is also an absolute deletion bound. Suppose the unweighted original
stock has \(T_8(X)\ge n^{5+\delta}\). Take any fixed \(C\subset X\)
with such a common-pitch cover, with the other seven slots completely
unrestricted. The proportion of original records with a specified slot
in \(C\) is at most
\[
   \left(\frac{T_8(C)}{T_8(X)}\right)^{1/8}
       \ll L\left(\frac{|C|}{n}\right)^{1/2}
                  \left(\frac{R(R+K)}{n^{1+\delta}}\right)^{1/8}.
\]
This is Hölder on the actual one-slot integral and (1). No restriction
on the remaining seven roots or passage to a near-sixth subset is used.
It does not permit choosing \(C\) after observing those seven roots.

## 5. A cover-free consequence for an excess

Suppose an actual unweighted \(X\) satisfies \(T_8\ge n^{5+\delta}\)
at polynomial height. For **every** positive integer \(K,D\), let
\(R_{K,D}\) be the number of occupied natural cells above. Then
\[
 R_{K,D}\big(R_{K,D}+K\big)\ \ge\ n^{1+\delta-o(1)},\qquad
 R_{K,D}\ \gg n^{-o(1)}
        \min\big(n^{(1+\delta)/2},\,n^{1+\delta}/K\big).                    \tag{6}
\]
The cells themselves are a cover. The loss is uniform in the grid and
its origin. In the \(T_8=n^{6-o(1)}\) regime, for every \(K\le n\)
one needs \(n^{1-o(1)}\) occupied cells, and for every \(K\ge n\) at least
\(n^{2-o(1)}/K\). The same conclusion holds for every
\(n^{1-o(1)}\)-root subset of the near-sixth low-fold model:
Cauchy on its true fourfold sums, drawn from a set of size \(n^{2+o(1)}\),
gives its own \(n^{6-o(1)}\) lower bound. At critical \(M=n^{2+o(1)}\),
these are the optimal exponents for simultaneous raw range and residue,
not a statement of uniform weights in each occupied cell.

The interval and its dilates have \(T_8\ge n^5/4\) for \(f=x^3\), by
Cauchy and dilation. They fit one row of length \(n\), or about \(\sqrt n\)
successive rows of length \(\sqrt n\), showing why a fixed-power gain
over the right side at dense square-root capacity cannot be required.
Conversely, the singleton cover has \(R=n,\ K=1\) and still permits
\(n^6\). Arbitrary sparse inputs are not proved to have a cover with
\(R(R+K)\le n^{1+o(1)}\), nor has the residual spectrum below the
cell-diagonal threshold been removed.