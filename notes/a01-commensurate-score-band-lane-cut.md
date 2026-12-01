# A01 × A04 — physical score-band separation cuts \(D_{\rm good}>n^{4/3}\)

Status: **PROVED exponent cut.**  This continues the commensurate quotient
branch after the common-scale and derivative-lane reductions.

Fix one rich outer vertex \(U\) inside the near-full commensurate subfan.
After \`a01-commensurate-quotient-common-scale.md\`,
\[
k_U(V)=D\ell
\]
is one fixed exact quotient on a subfan of size
\[
H=n^{2-o(1)},
\]
with
\[
|\ell|=n^{o(1)}.
\]
The genuine first prime satisfies
\[
p(V)\asymp P_0=n^{2-o(1)}.
\]
Hence every retained inner pair score lies in one real interval
\[
T(V)=T(U)-D\ell p(V)
\]
of length
\[
\boxed{
Y\ll D|\ell|P_0.
}
\tag{1}
\]

Work in the moderate common-scale regime
\[
D\le n^{2+o(1)}.
\tag{2}
\]
Then
\[
\boxed{
Y\le n^{4+o(1)}.
}
\tag{3}
\]

We prove that a near-full fan is impossible if, for some fixed
\(\varepsilon>0\),
\[
\boxed{
D_{\rm good}\ge n^{4/3+\varepsilon}.
}
\tag{4}
\]

## 1. Trim to high-occupancy score residue classes

Reduce the pair congruence
\[
P(y)+P(z)\equiv T(U)\pmod D
\]
modulo \(D_{\rm good}\).  Put
\[
a_r
=
\#\{x\in A:P(x)\equiv r\pmod{D_{\rm good}}\}.
\]

Fix a small \(\theta>0\).  Call a residue class high when
\[
a_r\ge n^{1-\theta}.
\]
There are at most
\[
n^\theta
\tag{5}
\]
high classes.

The number of ordered congruent pairs with the first endpoint in a low
class is at most
\[
\sum_{r:\,a_r<n^{1-\theta}}
a_r a_{T-r}
\le
n^{1-\theta}\sum_r a_{T-r}
\le
n^{2-\theta}.
\tag{6}
\]
The same holds with the second endpoint low.

Therefore an \(n^{2-o(1)}\) fan remains \(n^{2-o(1)}\) after restricting
both endpoints to high score classes.

## 2. Every high score class is a subpower union of long-pitch root lanes

Fix one high score residue \(r\).

Partition its roots by
\[
g=\gcd(D_{\rm good},P'(x)).
\]
The number of possible \(g\)'s is
\[
M^{o(1)}
\]
because \(D\) has polynomial height.

For each fixed \(g\), the derivative-refined local theorem puts the score
fibre into \(M^{o(1)}\) residue lanes of pitch
\[
Q_{\rm bal}(D_{\rm good},g)
\ge
D_{\rm good}^{1/2}.
\]
Under (4), every such lane has pitch
\[
\boxed{
q\ge n^{2/3+\varepsilon/2}.
}
\tag{7}
\]

Thus all roots in all high score classes are covered by at most
\[
n^{\theta+o(1)}
\tag{8}
\]
physical arithmetic lanes, each of pitch at least the value in (7).

## 3. One pair of such lanes contributes power fewer than \(n^2\) scores in the interval

Fix two lanes
\[
L_1,L_2
\]
of pitches
\[
q_1,q_2\ge q_0:=n^{2/3+\varepsilon/2}.
\]

Discard the fixed \(O_P(1)\) head so that \(P\) is strictly monotone and
\[
|P'(x)|\gg_P x^2.
\tag{9}
\]

Choose
\[
\boxed{
X=n^2 q_0^{-1/2} n^\eta
}
\tag{10}
\]
with a fixed small
\[
0<\eta<\varepsilon/16.
\]
For \(y,y'\ge X\) in the same lane, \(y'\ne y\), the mean-value theorem
and (9) give
\[
|P(y')-P(y)|
\gg
q_0 X^2
=
n^{4+2\eta}.
\tag{11}
\]
Taking the harmless \(o(1)\) in (3) smaller than \(\eta\), this exceeds the
entire admissible pair-score interval length \(Y\).

Consequently, for every fixed \(z\in L_2\), at most one **high**
\(y\in L_1\), \(y\ge X\), can satisfy
\[
P(y)+P(z)\in I,
\tag{12}
\]
where \(I\) is the interval from (1).

The number of low physical integers in \(L_1\) is at most
\[
1+\frac{X}{q_0}
\ll
n^2 q_0^{-3/2}n^\eta.
\]
Using (7),
\[
q_0^{3/2}
\ge
n^{1+3\varepsilon/4},
\]
so
\[
\boxed{
\#(L_1\cap[1,X])
\le
n^{1-3\varepsilon/4+\eta+o(1)}.
}
\tag{13}
\]

There are at most \(n\) actual roots in \(L_2\).  Therefore the total actual
pairs from \(L_1\times L_2\) satisfying (12) are at most
\[
n
+
n\cdot n^{1-3\varepsilon/4+\eta+o(1)}
\le
\boxed{
n^{2-2\varepsilon/3}
}
\tag{14}
\]
after reducing \(\eta\) and the harmless losses.

The same bound of course holds if the low endpoint is placed on the second
lane instead.

## 4. Sum over all high-score lane pairs

By (8), the number of ordered lane pairs is at most
\[
n^{2\theta+o(1)}.
\]
Combining (14),
\[
\#\{V:\text{both score residues high and }T(V)\in I\}
\le
n^{2-2\varepsilon/3+2\theta+o(1)}.
\]
Choose
\[
0<\theta<\varepsilon/12.
\]
Then this is
\[
\boxed{
n^{2-\varepsilon/3+o(1)}.
}
\tag{15}
\]

Adding back the low-score-residue contribution (6) still gives
\[
n^{2-c\varepsilon}
\]
for some absolute \(c>0\).

This contradicts the near-full fan size
\[
H=n^{2-o(1)}.
\]

Therefore:

\[
\boxed{
D_{\rm good}\le n^{4/3+o(1)}
}
\tag{16}
\]
throughout the moderate common-scale commensurate branch.

## 5. Consequence of the combined reductions

The commensurate quotient branch is now split as follows.

### Super-\(n^2\) total common scale

If
\[
D\ge n^{2+\varepsilon},
\]
the derivative-refined lane theorem forces polynomial mass onto the fixed
finite bad-prime set of the cubic.

### Moderate total scale

If
\[
D\le n^{2+o(1)},
\]
the present score-band separation forces
\[
\boxed{
D_{\rm good}\le n^{4/3+o(1)}.
}
\tag{17}
\]

Since A04 already has
\[
D\ge n^{1-o(1)},
\]
any remaining commensurate fan with a substantially larger common scale must
derive that excess from the fixed bad primes.

This is a genuine power improvement over the earlier
\(D_{\rm good}\le n^{2+o(1)}\).

## 6. Why the exponent \(4/3\) appears

The root lane has pitch at least
\[
q\ge D_{\rm good}^{1/2}.
\]
A score interval has width \(n^4\).  To make high-root cubic increments over
one lane step exceed \(n^4\), take the transition point
\[
X\asymp n^2q^{-1/2}.
\]
The number of lane sites below \(X\) is
\[
X/q
\asymp
n^2q^{-3/2}
\le
n^2D_{\rm good}^{-3/4}.
\]
This becomes power smaller than \(n\) exactly once
\[
D_{\rm good}>n^{4/3}.
\]

So \(4/3\) is the natural threshold of this physical lane-plus-score-band
argument, not an arbitrary bookkeeping choice.
