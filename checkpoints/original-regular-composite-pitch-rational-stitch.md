# Sharp eighth moment for regular coprime-factor composite pitches

**PROVED for this row family, not for arbitrary sparse inputs.**
Let \(f=aX^3+bX^2+cX+e\) be a fixed integral cubic, and let \(X\)
be covered by at most \(K\) arithmetic rows in \([-M,M]\), each of
length at most \(K\), with holes allowed. For the nonsingleton rows
assume, writing \(D_i\) for their positive pitches,
\[
 \begin{gathered}
 D_i\ge K^{\beta_0-o(1)},\qquad \beta_0=510/179,\qquad
 \gcd(D_i,(3ar_i+b)f'(r_i))\le M^{o(1)},\\
 D_i\ne D_j\quad\Longrightarrow\quad
                       \gcd(D_i,D_j^2)\le K^{1+o(1)} .
 \end{gathered}                                                       \tag{1}
\]
The second condition in (1) may be omitted for any pair with
\(\gcd(D_i,D_j)\ge\min(D_i,D_j)/M^{o(1)}\), as shown at the end.
Identical pitches may repeat arbitrarily. In particular, if the pitches
are squarefree, the shared divisor of different pitches may be as large
as \(K^{1+o(1)}\). There is no requirement
that any pitch contain a large prime factor. Then for all \(|w_x|\le1\),
\[
              \int_{\mathbb T}
                  \left|\sum_{x\in X}w_x e(\theta f(x))\right|^8
                           \ll M^{o(1)} K^{10}.                        \tag{2}
\]
The [large-prime version](https://github.com/Su-long-ai/math/blob/417036811e24d3e0d9b24ebfbd763fb09d6e776f/checkpoints/original-regular-large-prime-pitch-quadratic-detector.md)
can use the lower pitch threshold \(216/83\). This composite version
does not replace that result, or imply a row cover for unrestricted \(X\).

## 1. Preserve the true signed test and divide the witness first

Use the signed terminal descent and minimum-slot rule of
[the tilted strip](https://github.com/Su-long-ai/math/blob/6875c49c/checkpoints/original-regular-offset-tilted-moment-strip.md).
As in the large-prime version, the bounded central segment,
very small \(K\) relative to \(M\), and \(K\ge M\) can all be paid
directly. Thus \(M\) can be taken polynomially bounded in \(K\)
with exponent depending on the desired height loss.

Put \(L=f'\) and \(B_f(x)=3ax+b\).
Group roots by their assigned row's original pitch \(D_i\).
If any group controls \(|F_*|/4\) at a terminal angle, the
common-pitch eighth moment pays that portion, summing over
groups as before. On other angles, for row \(i\) remove its
equal-pitch group and the derivative-bad palette. They are
disjoint by the own-offset regularity. The inherited pitch
\(D=D_i/\gcd(m,D_i)\) satisfies \(D_i/D\le M^{o(1)}\).
Since \(D\ge K^{\beta_0-o(1)}\) and \(DH\ll N/m\) for the actual
occupied index span \(H\), the entire row is one strip chunk.
Every other external nonsingleton row has pitch \(D_j\ne D_i\).
Its actual polynomial \(L(y(t))\) in raw row indices has
leading coefficient \(3aD_j^2\).

The original long-fibre witness of the tilted test gives
\[
 D\mid u L(y)-v L(r),\qquad 0<u\le T,\quad |v|\le T,\quad
                                  T\ll K/U .
\]
Set \(h=\gcd(u,v)\), and classify each chosen witness by the
divisor \(g=\gcd(h,D)\) of \(D\). Then
\[
       (u',v')=(u/h,v/h),\qquad \gcd(u',v')=1,\qquad
       Q=D/g,\quad T'=T/g,\quad
       Q\mid u'L(y)-v'L(r),\quad 0<u'\le T',\quad |v'|\le T'.            \tag{3}
\]
There are only \(M^{o(1)}\) divisor bins. Dividing the witness
before producing an auxiliary rational equation is essential:
it avoids having to invert a possibly large nonunit modulo \(Q\).

## 2. Composite determinant and true dense factors

Use the large-prime proof's columns
\(t^j (u')^{d-i}(v')^i\), \(0\le i\le d,\ 0\le j\le3d-2i\).
Replace \(v'\) in these columns by
\(L(r)v'-u'L(y(t))\). This is integer triangular, with determinant
\(L(r)^{\sum i}\). The resulting evaluation determinant is divisible
by \(Q^{\sum i}\), so the original determinant is divisible by
\((Q/\gcd(Q,L(r)))^{\sum i}\), prime by prime. The gcd here is
subpower. Thus one obtains a bounded-degree true auxiliary
polynomial on each window when
\[
            Q/M^{o(1)}
              \gg_\sigma (T')^{12/5+\sigma} W^{13/5+\sigma}.
\]
Taking \(W\) as if \(Q=D\) and \(T'=T\) is valid: the division by
\(g\) loses one power of \(g\) in the modulus, but more than two
powers in the determinant size. The height, factorization, and
effective Hilbert-irreducibility steps work unchanged; in particular
nonlinear \(Y\)-factors cost \(M^{o(1)}\sqrt W\) per window.
For primitive coprime \(A,B\in\mathbb Z[t]\), joint primitivity as
in the earlier note, a true rational factor \(A/B\) of degree
\(k=\max(\deg A,\deg B)\ge1\) also has the earlier whole-function
height bound \(M^{o(1)}(1+(T')^{1/k})\).

There is a replacement for interpolating the modular polynomial
on a field. On any hit of a rational function \(A/B\),
primitivity of \(u',v'\) means \((v',u')\) is
\((A(t),B(t))/\gcd(A(t),B(t))\), up to their common sign.
Consequently
\[
                      Q\mid A(t)L(r)-B(t)L(y(t)).                     \tag{4}
\]
Let \(d_P\) be the gcd of \(Q\) and all the coefficients of the
polynomial in (4), with \(d_P=Q\) for the zero polynomial.
For a nonzero degree-\(\le b_0\) polynomial after removing that
gcd, the CRT root-packing proof gives at most
\[
        M^{o(1)}(1+W/(Q/d_P)^{1/b_0})
\]
eligible indices in a window. Indeed each prime-power root set
can be covered by boundedly many progressions of step at least the
\(b_0\)-th root of its modulus, by the primitive-polynomial
interpolation argument. Thus for a dense patch, meaning
\(r_0\asymp W K^{-\eta}\) genuine hits with \(r_0\) growing by a
power, one has
\[
                     d_P\ge Q K^{-b_0\eta-o(1)}.                     \tag{5}
\]

As in the earlier proof, from true dense data we also have,
in the local window origin,
\[
 |[t^j]A|,\ |[t^j]B| \ll M^{o(1)}T' W^{-j}K^{k\eta}.                      \tag{6}
\]
Indeed the interpolation sites in the same actual CRT class
are separated by at least \(W K^{-\eta}g_*^{1/k}/M^{o(1)}\),
where \(g_*\) is their common reduced-value divisor. The
factor \(g_*\) in the numerator bound is canceled as in the
large-prime proof, and any remaining fractional power is
controlled by \(g_*\ll M^{o(1)}K^{k\eta}\).
For \(k=0\), replace this by the simpler
\(\max(|A|,|B|)\le T'\) from the primitive witness.
In (5) we may initially use \(b_0=k+2\).
Write \(g=K^\gamma\) up to bounded rounding.
If \(\deg B+2>\deg A\), the integer leading coefficient of \(B\)
is divisible by \(d_P/\gcd(d_P,3aD_j^2)\); the removed gcd is at
most \(K^{1+o(1)}\) by (1). If instead \(\deg A>\deg B+2\),
the leading coefficient of \(A\) is divisible by
\(d_P/\gcd(d_P,L(r))\), with only a subpower removal.
Both alternatives are impossible whenever
\[
                 \beta_0-2+\xi-(2k+2)\eta>0                           \tag{7}
\]
by a fixed margin, since \(T'\ll K^{1-\xi-\gamma}\)
and \(Q\ge K^{\beta_0-\gamma-o(1)}\).
As verified below, (7) holds exactly where a degree \(k\le5\)
factor needs stitching or has no sufficient direct bound.
It follows that \(\deg A=k,\ \deg B=k-2\), excluding \(k=0,1\)
there. For the remaining dense factors we can now strengthen
(5) to \(d_P\ge Q K^{-k\eta-o(1)}\).

## 3. Macroblock margins and the original budget

Write \(n_*\asymp K^\alpha,\ U\asymp K^\xi\). As in the
large-prime proof, we can first dispose of small classes
\(\alpha\le3/2+\epsilon_0\) and thresholds
\(\xi\le4-2\alpha+\epsilon_1\) by \(U n_*^3\).
On the other thresholds set
\[
 \eta=(\xi+2-\alpha)/3+\delta\le\xi/2-\epsilon_1/12,\qquad
 w=\min(1,(5\beta_0-12+12\xi)/13-\tau),\qquad
 W\asymp K^w,\quad r_0\asymp W K^{-\eta}.
\]
Take all positive slacks as in the earlier theorem.
Then \(w>2\eta\), and \(w>\eta+(1-\xi)/6\), since
\((5\beta_0-12)/13>1/6\) and the uncapped left slope is larger.
The capped case follows from the small-class cutoff.
Thus nonlinear factors and degree \(k\ge6\) rational functions
are already paid per \(W\)-window. For \(1\le k\le5\), also pay
a degree directly when \(w>\eta+(1-\xi)/k\) by a small margin.
That leaves, up to small slacks,
\[
 \xi\le C_k=\frac{1/k-(5\beta_0-12)/13}{11/26+1/k}.
\]
At \(\eta\le\xi/2\) the left side of (7) is at least
\(\beta_0-2-kC_k>0\) for \(1\le k\le5\).
Indeed its numerator with denominator \(179(11k+26)\) is
\(804k^2-2982k+3952\), positive everywhere.
For \(k=0\), (7) is automatic from \(\eta\le\xi/2\).
Thus only \(2\le k\le5\) with the stated exact degrees require
stitching.

Enlarge the active window scale \(W_1\) to aligned macroblocks
of size \(S\ge W_1\), and translate each pair of origins to one
actual origin as in the large-prime proof. Their coefficient
divisibilities (4)–(5) imply every coefficient of
\(A_1 B_2-A_2 B_1\), after the subpower gcd with \(L(r)\),
is divisible by a modulus at least
\[
         \gcd(d_{P_1},d_{P_2})/M^{o(1)}
                           \ge Q K^{-2k\eta-o(1)}.
\]
The coefficient bound is
\(M^{o(1)}(T')^2 K^{2k\eta}(1+S/W_1)^{2k-2}\).
It forces equality of the two true rational functions if
\[
       \log_K(S/W_1)<
              \frac{\beta_0-2(1-\xi)-4k\eta}{2k-2}.
\]
Here the divisor \(g\) only helps: the coefficient size gains
\(g^{-2}\) while the available modulus loses just \(g^{-1}\).
The numerator is bounded below, before small slacks, by
\(\beta_0-2-(2k-2)C_k\ge0\).
This reduces to
\[
           \beta_0(20k^2-9k+26)\ge48k^2+26k,
\]
whose difference at \(\beta_0=510/179\), multiplied by \(179\),
is \((k-3)(1608k-4420)\ge0\) on the relevant integer degrees.
The strict margin in \(\eta\) opens the equality at \(k=3\).

Thus as in the large-prime proof we may reapply the actual
CRT-spacing bound (6) on the newly dense factors and iterate
enlargement by a fixed power of \(K\) until
\(s=\log_K S>\eta+(1-\xi)/k\) by a power. At each intermediate
stage evaluate (5) anew for any surviving dense factor;
the integer origin and the signed original support remain
the same. Charge nondense factors at the usual
\(M^{o(1)}K^{1-\eta}\) cost per stage. If \(w\) itself already
beats the lower scale, use the original small windows.
Counting one true function per macroblock yields
\(M^{o(1)}K^{1-\eta}\) hits for any one external row, including
the small discarded factors and divisor bins. There is no replacement
of the original signs, roots or equality by residue representatives.
The actual minimum-slot cost is then
\(M^{o(1)}U K^{6-3\eta}\ll M^{o(1)}K^4 n_*\).
The final \(K^4\) factor over tests, and terminal root
multiplicity \(\sum_* n_*\ll M^{o(1)}K^2\), prove (2).

There is a slightly wider conductor allowance at pitch
\(D_i\ge K^{3-o(1)}\): the same argument permits
\(\gcd(D_i,D_j^2)\le K^{17/12+o(1)}\) for different pitches.
In (7) use \(3-1-17/12=7/12\) in place of \(\beta_0-2\).
The four crossover values are then obtained by setting
\(\beta_0=3\) in \(C_k\); \(k C_k\le7/12\), with equality
only at \(k=2,\ C_2=7/24\). The strict margin in \(\eta\)
opens that equality. All macroblock inequalities only
improve as the pitch parameter increases.

## 4. Arbitrary overlap of near-common pitch groups

First split the assigned input into dyadic original pitch bands;
Minkowski over \(O(\log M)\) bands is harmless. Work in one band,
so all retained nonsingleton pitches are comparable. Let \(A_0=M^{o(1)}\)
be an upper bound for twice the allowed ratios
\(\min(D_i,D_j)/\gcd(D_i,D_j)\) in the near-common exception of the
statement. For each test \(i\) remove precisely the set of rows
with \(\gcd(D_i,D_j)\ge D_i/A_0\), including its own pitch.
The set is not assumed to be disjointly partitioned by its large
shared divisors.

For every divisor \(d\) of some \(D_i\) with \(d\ge D_i/A_0\),
let \(G_d\) consist of all true roots in assigned rows whose
pitch is divisible by \(d\). In the fixed pitch band these
rows are covered by common step \(d\) and length at most
\(O(K A_0)\), so the common-pitch complete eighth moment bound
is \(M^{o(1)}K^2 n_{*,d}^4\) in a terminal class. Use distinct
values of \(d\): each actual root belongs to at most \(M^{o(1)}\)
of them, since \(d\) must divide its original pitch. Thus the
sum of these moment bounds remains
\(M^{o(1)}K^2 n_*^4\). On angles at which some \(G_d\) carries
an \(M^{-o(1)}\) portion of the terminal amplitude, these bounds
already pay the desired moment.

For the other angles, Möbius-expand the actual indicator
\[
 \mathbf 1_{\gcd(D_i,D_j)\ge D_i/A_0}
       =\sum_{d\mid \gcd(D_i,D_j)}\lambda_{i,d},\qquad
 \lambda_{i,d}=\sum_{\substack{e\mid d\\ e\ge D_i/A_0}}\mu(d/e).
\]
Only \(d\ge D_i/A_0\) is used, and for each test
\(\sum_d|\lambda_{i,d}|\le M^{o(1)}\).
Choosing the preceding angular threshold sufficiently small
relative to this sum makes the removed **signed** amplitude
at most one fourth of \(|F_*|\). No unsigned union estimate is
used. The removed rows are all derivative-good for test \(i\):
for a shared \(d\ge D_i/A_0\), their own regularity controls the
gcd of the two derivative factors with \(d\), and \(D_i/d\)
is subpower. Therefore this deletion is disjoint from the
ordinary derivative-bad palette. The preceding proof applies
unchanged to the surviving external rows, where the
small shared-square-divisor condition now applies.
This does not pay uncontrolled shared divisors at intermediate
sizes.

[Finite checks](../experiments/original_regular_large_prime_pitch_detector.py)
exercise the primitive-witness normalization on a genuine cubic
derivative with a composite modulus, the exact determinant divisor
when the anchor derivative is a nonunit, and coefficient content
and cross products over different common divisors.
