# Adjacent denominators and a common-field digital model for the actual cubic

**Proved necessary model, not the unrestricted bound.** Prime powers
are not the only efficient moduli at the critical exponent. We can use
**arbitrarily many prescribed neighbouring taps**, with every subproduct
of the right length simultaneously efficient. On a large set of genuine
roots this puts both raw and score words on *one* prime-field vector
space. Each score word splits as a sum of one-coordinate functions
for **every** full stencil. This is stronger than independent CRT
labels with no common linear geometry. No distributional independence
on a selected thin subset is asserted.

## 1. From repeated roots to nearby, distinct factors

Let \(Y\subset[-n^C,n^C]\cap\mathbb Z\) be nonempty, of cardinality
\(n^{b+o(1)}\), with \(|Y+Y|\le L|Y|\), where \(L=n^{o(1)}\)
changes from use to use. Fix \(\beta>0\), a finite list of distinct
nonnegative integers \(a_0=0,a_1,\ldots,a_N\), and a positive integer
\(H\). For almost every prime \(P\asymp n^{\beta+o(1)}\) in a specified
dyad, there exists a positive integer \(B\le L\) such that
\[
 q_i=P+B a_i,\qquad
 \left|Y\bmod\prod_i q_i^{h_i}\right|
   = n^{\min(b,\beta\sum h_i)+o(1)}
 \quad(0\le h_i,\ \sum h_i\le H).                                       \tag{1}
\]
The \(q_i\) are pairwise coprime. Only \(q_0=P\) is required prime.
Any fixed finite family of low-fold sets works with a common choice.
The same proof works for any specified large prime \(P\) already
satisfying the corresponding bounds for its powers through \(H\).

Choose \(P\) good for \(P^j,\ 1\le j\le H\) by
[physical extrapolation](original-typical-prime-powers-by-physical-extrapolation.md).
Fix \(R>C/\beta+3\), a large constant \(D\), and an integer \(A\)
divisible by every prime up to \(D+R+\max_i a_i\); a factorial will do.
Consider \(B=As,\ 1\le s\le D+R\). For each \(s\) these factors
are pairwise coprime: a common prime would divide \(As(a_i-a_j)\)
and hence \(A\), but each factor is congruent to \(P\) there.
For any fixed \(i\ne0\), the numbers \(P+Asa_i\) for different \(s\)
are pairwise coprime by the same argument. All constants here are
fixed before taking \(n\) large.

For a pattern of total weight \(j>0\), take representatives \(U\)
of \(Y\bmod P^j\) from \(Y\). The \(D\) coefficients of
\(F(T)=\sum_{\ell=0}^{D-1} y_\ell T^\ell\), \(y_\ell\in U\),
are determined by
\[
 F(s)\bmod\prod_i(P+Asa_i)^{h_i}\quad(1\le s\le D+R).                       \tag{2}
\]
Indeed for a difference \(G\) giving all zero readings, interpolate
the first \(D\) evaluations modulo \(P^{h_0}\) (the Vandermonde
determinant is a unit) and divide out this integer coefficient factor.
For any \(i>0\) still present, the integer
\[
             (Aa_i)^{D-1}G(-P/(Aa_i))
\]
for the current quotient is divisible by every \(P+Asa_i\). Their
product is at least \(P^{D+R}\), while the absolute value is
\(O_{A,D,N,H}(n^C P^{D-1})\), so it vanishes. Divide out the primitive
linear factor \(P+Aa_i T\) over \(\mathbb Z\) by Gauss's lemma.
The coefficient heights remain \(O_{A,D,N,H}(n^C)\): solve upwards
from the constant coefficient, dividing by \(P\) at each step.
At every evaluation the required product divisibility remains after
decrementing \(h_i\). Repeat, including multiplicities. The lowest
nonzero coefficient of the original difference would be divisible
by \(P^j\), impossible for two distinct representatives. This proves
(2), also when a quotient is forced to vanish earlier.

Each evaluation is a sum of a fixed number of elements of \(Y\).
For every modulus \(m\) and fixed \(v\), adding a largest fibre in
\(Y\bmod m\) to representatives shows
\[
         |vY\bmod m|\le |Y\bmod m|\,|(v+1)Y|/|Y|\le L|Y\bmod m|.
\]
Taking logarithms of (2) therefore gives
\[
 D\log_n|Y\bmod P^j|
 \le \sum_{s=1}^{D+R}\log_n\left|Y\bmod\prod_i(P+Asa_i)^{h_i}\right|+o(1).
\]
Each summand is at most \(\min(b,\beta j)+o(1)\).
Sum the average deficits for the fixed finite list of patterns and sets;
one \(s\) has total loss \(O_{H,N,C,\beta}(R/D)+o(1)\) for one input
(and multiply by the list length for several). Take \(D\) arbitrarily
large for each prescribed accuracy and then diagonalize sufficiently
slowly, so \(B=n^{o(1)}\). This proves (1). It does not state that one
fixed shift works for all \(n\).

## 2. Genuine digit profiles, not polynomial multiplication without carries

Assume now the [critical model](original-critical-all-grids-and-raw-square-lifting.md):
\(M=n^{2+o(1)}\), \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\),
\(S=f(X)\) for a fixed integral cubic of leading coefficient \(a\ne0\),
and \(|jS|\le Ln^2\) for every fixed \(j\). The scalar question does
**not** give this for a general fixed super-fifth excess.
Take \(Y=2S\), which has size \(n^{2+o(1)}\) by the fourth moment.
Fix \(k\ge2,\ N\ge k\), choose \(P\asymp_f M^{1/k}\) by §1 with
\(\beta=2/k,\ H=k\), and the dyad sufficiently high that
\(2M<P^k\) and every element of \(Y\) and \(S\) has absolute
value less than \(P^{3k}/2\). Put \(\lambda_i=-Ba_i\).
For \(x\in X\) and \(y\in Y\cup S\), let \(R_x(T)\), \(D_y(T)\)
be their **actual balanced base-\(P\) digit polynomials**, of degree
less than \(k,3k\), respectively. Write bars for coefficient reduction
modulo \(P\), and let \(\ell_i(R)=R(\lambda_i)\) in \(\mathbb F_P\).
The \(\lambda_i\) are distinct in this field. We have
\[
 R_x(P)=x,\qquad D_y(P)=y,\qquad
 R_x(\lambda_i)\equiv x,\quad D_y(\lambda_i)\equiv y \pmod {q_i}.          \tag{3}
\]
In general \(D_{f(x)}(T)\ne f(R_x(T))\).

Put \(\mathcal Y=\{\overline{D_y}:y\in Y\}\).
This set has size \(P^{k+o(1)}\); every fixed signed sumset of its
elements has size at most \(LP^k\). Indeed in a fixed sum every
integer coefficient is \(O(P)\), so a given actual integer value
of the sum fixes successively each digit up to \(O(1)\) choices.
The corresponding fixed signed fold of \(Y\) has size at most
\(Ln^2\) by Plünnecke–Ruzsa. The same upper holds if one adds a
fixed number of \(\overline{D_s}\) from \(s\in S\), by translating
each copy of \(S\) into \(2S\).

For every \(J\subset\{0,\ldots,N\}\) of size \(k\), write
\(\pi_J=(\ell_j)_{j\in J}\). Then
\[
               |\pi_J(\mathcal Y)|\ge P^k/L,\qquad
       |(m\mathcal Y-m\mathcal Y)\cap\ker\pi_J|\le L .                       \tag{4}
\]
Indeed the integer evaluations are \(O(LP)\), so given their residues
modulo \(P\), they have at most \(L\) possible lifts. Apply (3) and
(1) to obtain the image estimate. For the kernel estimate add one
representative of every image point. This also gives the bound for
a translated fibre and any fixed folds including \(\overline{D_s}\).

## 3. Full-domain sections, one small carry, all full stencils at once

For each \(i\in J\) there is a map
\(\Phi_{J,i}:\mathbb F_P\to\mathbb F_P^{3k}\) such that
\[
 \pi_J\Phi_{J,i}(z)=z e_i,\qquad
 |\{\Phi_{J,i}(z)+\Phi_{J,i}(z')-\Phi_{J,i}(z+z')\}_{z,z'}|\le L.           \tag{5}
\]
Moreover as \(d\) ranges over \(\mathcal Y\) and all genuine
\(\overline{D_{f(x)}}\),
\[
              d-\sum_{i\in J}\Phi_{J,i}(\ell_i(d))
                     \quad\text{takes at most \(L\) values}.              \tag{6}
\]
To see this, put \(K_i=(\mathcal Y-\mathcal Y)\cap
\ker\pi_{J\setminus\{i\}}\). A largest fibre on the other \(k-1\)
axes in (4), differenced against a representative, gives
\(|\ell_i(K_i)|\ge P/L\). At most \(L\) translates of this set
cover \(\mathbb F_P\), e.g. by independent random translates and
a union bound. Lift the translating constants to vectors on just
the \(i\)-axis of \(\pi_J\), possible by Vandermonde. Choose one
representative for each value from the corresponding translates of
\(K_i\). In each fixed choice of translation labels, the defect
in (5) has zero projection and belongs to a fixed translate of a
bounded signed fold. Use (4). The same proof with \(k\) labels
gives (6). All products of the fixed number of subpower losses are
still \(L\). This construction **does not** demand a uniform bound
on the individual coordinates of an integer lift of a defect.

There is a **single** \(X'\subset X,\ |X'|\ge n/L\), on which
the following hold for every \(J\) simultaneously. Put \(u=\bar R_x\).
There are one-variable functions \(b_i:\mathbb F_P\to\mathbb F_P\)
and vectors \(c_J\) such that
\[
 \ell_i(\overline{D_{f(x)}})=b_i(\ell_i(u)),\qquad
 \boxed{\quad\overline{D_{f(x)}}=c_J+
         \sum_{i\in J}\Phi_{J,i}\big(b_i(\ell_i(u))\big).\quad}             \tag{7}
\]
Keep the most common joint values of the finitely many carries (6)
and, for each \(i\), the integer quotients in the Euclidean divisions
of \(R_x(\lambda_i)\) by **\(P\)** and \(D_{f(x)}(\lambda_i)\)
by **\(q_i\)**. All have only \(L\) values. The reduced raw
evaluation now determines the true integer \(R_x(\lambda_i)\);
(3) and the fixed second quotient give the exact integer
\(D_{f(x)}(\lambda_i)\). This proves (7); define unused labels
arbitrarily. At \(i=0\) one can and does take \(b_0=f\bmod P\).

In particular for every \(k\)-subset \(J\) avoiding \(0\),
\[
                  f(u_0)=c_{J,0}+\sum_{i\in J} h_{J,i}(\ell_i(u))
                          \qquad\text{in }\mathbb F_P,                    \tag{8}
\]
where \(u_0=\ell_0(u)\) is the constant digit. This is projection
of (7) to its own constant digit. Equations (5)–(8) are exact at
**one common prime**, in contrast with reducing a merely formal
no-carry profile.

## 4. Multiple taps, actual carries and the two simultaneous energy tests

One may use *every* multiplicity pattern \(\mathbf h\) of total weight
\(k\) in (1), with the \(i\)-th block now consisting of the \(h_i\)
Hasse derivatives
\[
   U_{i,r}(R)=[Z^r]R(\lambda_i+Z)\pmod P,\quad 0\le r<h_i.
\]
Indeed \(R(P)\bmod q_i^{h_i}\) is determined by the corresponding
**integer** Taylor coefficients since \(P-\lambda_i=q_i\); those
coefficients again have size \(O(LP)\). Thus (4) holds for these block
projections by (1), and the Hermite map on degree \(<k\) is invertible
by pairwise coprimality of \((T-\lambda_i)^{h_i}\). In §3 replace the
individual axis by the whole block, using the largest fibre on the
other \(k-h_i\) coordinates. Its image has size at least \(P^{h_i}/L\),
so the same argument gives (5)–(7) with sections on
\(\mathbb F_P^{h_i}\). For exact determination in (7), color **each**
integer Taylor coefficient by the same two types of quotient as
before, through order \(k-1\). From the raw block one recovers the
integer raw Taylor coefficients and hence \(f(x)\bmod q_i^{h_i}\).
Recover the integer score Taylor coefficients in increasing order:
the next one modulo \(q_i\) follows by subtracting lower terms and
dividing by the appropriate power of \(q_i\), and its recorded quotient
then determines the integer. Retain also the common carries (6) for
all these patterns. The number of patterns is fixed. In particular,
this is a simultaneous statement on **one** \(X'\), not a choice
of a different support in each chart.

Writing \(x_j,y_j\) for the balanced digits of \(x,f(x)\), this uses
the actual triangular lift at tap zero:
\[
 y_j\equiv f'(x_0)x_j+
 \frac{f(\sum_{a<j}x_aP^a)-\sum_{a<j}y_aP^a}{P^j}\pmod P
 \quad (1\le j<k).
\]
The quotient is integral and must not be discarded. The higher score
digits are determined as well, with \(x_j=0\) for \(j\ge k\).

Let \(\mathcal A=\{\bar R_x:x\in X'\}\) and
\(\mathcal B=\{\bar D_{f(x)}:x\in X'\}\), counting roots with
multiplicities for the second set. For any block projection \(\pi\)
of total weight \(d\le k\), if \(m_\pi\) counts projected raw roots and
\(r_\pi\) counts projections of ordered sums of two score words, then
\[
 \boxed{\quad \sum m_\pi^2\le L(n+n^2/P^d),\qquad
              \sum r_\pi^2\le L n^4/P^d.\quad}                             \tag{9}
\]
These upper bounds persist on every further subset. Thus any retained
\(n^{1-o(1)}\) roots have raw block images of size
\(P^{\min(d,k/2)+o(1)}\), and *two-score* block images of size
\(P^{d+o(1)}\), with the same exponents for collision and Shannon
entropy in base \(P\).

For the first inequality, equal raw blocks imply equality of integer
raw Taylor coefficients by the retained colors. Hence the roots are
congruent modulo \(D=\prod_i q_i^{h_i}\). Apply the
[all-grid estimates](original-critical-all-grids-and-raw-square-lifting.md)
on either side of \(D=n\). For the second, the **unprojected** score
energy is at most \(Ln^2\): each sum of two reduced balanced words
determines at most \(2^{3k}\) integer sums by lifting its coefficients,
so use Cauchy and the scalar fourth moment. A full block projection has
fibres of size at most \(L\) on this sumset by (4). Extending a partial
projection to a full one costs at most \(P^{k-d}\) more in Cauchy,
proving (9). Likewise
\[
                  E_+(\mathcal A)\le Ln^2,\qquad
 \max_{v\ne0}|\mathcal A\cap(\mathcal A+v)|\le L\sqrt n                     \tag{10}
\]
by at most \(2^k\) actual lifts and the same all-grid theorem.
In particular in any affine subspace of codimension \(c\) there are
at most \(L n P^{-c/4}\) raw words, by Cauchy on their sums.

## 5. A falsifiable common-field test and a limitation

For every \(k\)-set \(J\) avoiding zero form the incidence matrix with
rows \(u\in\mathcal A\) and columns \((i,t)\in J\times\mathbb F_P\),
entries \(1_{\ell_i(u)=t}\). By (8), **every** relation on the rows
over \(\mathbb F_P\) annihilates \(f(u_0)\). In fact (7) says it
annihilates *all* \(3k\) true score digits. For example a parity trade
with identical multisets on each tap forces identical signed scores
modulo \(P\). If the eight constant digits form an affine three-cube
with three nonzero steps, its parity difference is a nonzero signed
\(6a\) times their product for large \(P\), so that trade is impossible.

There are many relations when \(k>2\), since \(kP\ll |\mathcal A|\).
Their number alone proves nothing. Here is a warning about dropping
the additional tests. Take \(k=2d\ge4\) and the *abstract* family
\[
 U(T)=u_0+u_1T+\cdots+u_{d-1}T^{d-1}+f(u_0)T^{k-1},
 \qquad u\in\mathbb F_P^d .
\]
Each \(d\) distinct taps has fibres of size at most three: interpolate
the low coefficients after subtracting the highest term; the equation
for \(u_0\) is \(u_0+c f(u_0)=b\). Nevertheless (8) holds on **every**
full stencil by linear interpolation of the leading coefficient. This
family is not an integer counterexample: its support lies in a
proper linear subspace, violating (10), and no true product digits
are supplied.

**Open test.** Under (9)–(10) and the actual cubic digit law, must
some \(k\)-tap incidence matrix gain rank on adjoining at least one
true score digit? The test can also use block columns with a label
for a whole jet. A positive answer at any fixed \(k,N\), uniformly
for the above choices, would exclude this critical near-sixth model,
not alone settle arbitrary \(n^{5+\delta}\) excess.

The companion regression checks finite interpolation, honest carries,
sections, two fifth-scale controls, and the abstract rank warning.
It is not evidence for the missing rank increase.
