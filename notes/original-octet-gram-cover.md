# From any family of marked balanced winners to single-root correlations

**PROVED.** A covering lemma, not an unrestricted eighth-moment estimate.
The frequencies need not be a subgroup, and the Fourier transform of
their distribution need not be nonnegative. The application to
[retuned native grids](../checkpoints/original-retuned-octet-grid.md)
allows a different lower phase at each tooth.

## 1. The covering statement

Let \(f\) assign integer scores to \(n\ge 2\) letters \(x\in A\), and
write \(F(v)=\sum_A e(vf(x)),\ T=\int_{\mathbb T}|F|^8\).
Assume for a fixed \(4<p<8\) that
\[
                         T(B)\le T(|B|/n)^p\quad(B\subset A).
\]
Give each root a reading \(Y_x\) in any finitely generated abelian
group \(G\). Use precisely the **true** octets
\[
  f_1+f_2-f_3-f_4=f_5+f_6-f_7-f_8,\qquad Z=Y_1+Y_2-Y_3-Y_4.
\]
Write \(e(u)=\exp(2\pi i u)\), and in additive notation on the dual set
\[
 W_c(\lambda)=T^{-1}\sum_{\omega}c_\omega\lambda(Z),\qquad
 P(\lambda)=\left|n^{-1}\sum_{x\in A}\lambda(Y_x)\right|^2,
 \qquad W=W_{\bf 1}.
\]
Here \(|c_\omega|\le1\) is arbitrary but **fixed through the family**.
An actual external displacement or any fixed translation of the
frequencies can be included in the mask. No change in the underlying
equality or in the measure on octets is made.

For \(0<\eta\le1\), put \(L=\log n,\ H=1+\log(1/\eta)\).
For any probability distribution \(\mu\) on characters where
\(|W_c|\ge\eta\), independently draw \(\lambda,\lambda'\sim\mu\).
Then, for some \(C_p\) depending only on \(p\),
\[
 \boxed{\displaystyle
       \mathbb E P(\lambda-\lambda')\ \ge\
       \zeta:=\exp[-C_p H\log(2+L/H)].}                                \tag{1}
\]
In particular **all** the high characters are covered by
\[
 \{ |W_c|\ge\eta\}\ \subset\
         \bigcup_{j\le 2/\zeta}
                \big(\lambda_j+\{P\ge\zeta/2\}\big),
         \qquad |W_c(\lambda_j)|\ge\eta.                              \tag{2}
\]
Indeed greedily pick centers outside the previous translates. The
uniform law on \(m\) centers gives \( \zeta\le1/m+\zeta/2\) by (1).
No measurability of a rule choosing extra phases is required for (2).
At fixed amplitude the cost and inverse threshold are polylogarithmic;
at any subpower amplitude both are subpower. A prescribed center
can still require its own translate. This latter distinction is necessary
even for a character mask.

## 2. Two different positive matrices on actual roots

Put \(F_\lambda(v)=\sum_x\lambda(Y_x)e(vf(x))\).
By the [exact octet expansion](original-balanced-octet-return-operator.md),
\(W(\lambda)=T^{-1}\int |F|^4|F_\lambda|^4\). Let
\[
 \pi_{xy}=T^{-1}\int |F(v)|^6 e(v(f(x)-f(y)))\,dv,\qquad
 \Pi_{xy}=n\pi_{xy},\qquad
 C_{xy}=\left|\mathbb E_{\lambda\sim\mu}
                    \lambda(Y_x-Y_y)\right|^2 .
\]
Both matrices \(\Pi,C\) are positive semidefinite and **entrywise
nonnegative**: use the sixth-power expansion for \(\pi\), and
independent differences of the characters for \(C\).
We have \(\sum\pi_{xy}=1,\ C_{xx}=1\).
The operator \(\Pi\) acts by ordinary matrix multiplication; use uniform
probability norms on \(A\). There is no claim its rows all sum to one.

Rotate the marked values to have positive real part, and apply Cauchy
in the original uniform octet probability space. This gives
\(\eta^2\le\mathbb E_{\lambda,\lambda'}W(\lambda-\lambda')\):
after the square, discard the rotations using \(W\ge0\) and use
\(\mathbb E_\omega|c_\omega|^2\le1\).
For any character \(\xi\), Hölder and the eighth expansion give
\[
 W(\xi)\le\left(T^{-1}\int |F|^6|F_\xi|^2\right)^{2/3}
           \left(T^{-1}\int |F_\xi|^8\right)^{1/3}
      \le \left(\sum_{x,y}\pi_{xy}\xi(Y_x-Y_y)\right)^{2/3}.
\]
The expression in parentheses is real nonnegative. Concavity gives
\[
            \eta^3\le\sum_{x,y}\pi_{xy} C_{xy}
                        =\operatorname{tr}(C\Pi)/n .                  \tag{3}
\]
The desired quantity instead is \(n^{-2}\sum C_{xy}\). The next
step compares these **two** tests without assuming uniform pair
multiplicities in the octets.

## 3. Hyperbounded powers and trace Jensen

Choose \(8/p<s<2\), let \(s'=s/(s-1)\), and \(\rho=s'/s>1\).
Writing \(F_a\) for the extension with coefficients \(a_x\),
\[
 \|F_a\|_8\le T^{1/8}\int_0^\infty
               \Pr(|a|>v)^{p/8}\,dv\le C_s T^{1/8}\|a\|_s .
\]
The first step majorizes by \(|a|\) in the eighth expansion and uses
layer cake; the second uses Markov above \(\|a\|_s\), since \(sp/8>1\).
Thus \(\|\Pi\|_{s\to s'}\le C_s^2\) by bounding
\(T^{-1}\int |F|^6\overline{F_a}F_b\).
For an indicator \(1_B\) the sharper
\(\sum_{x\in B,y}\pi_{xy}\le (|B|/n)^{p/8}\) follows directly by Hölder.

Set \(D=(4/\eta^3)^{8/p}\), and zero all rows and columns of
\(\Pi\) for which the original row sum exceeds \(D\). The removed
letter proportion is at most \(1/D\), so the resulting \(Q\) satisfies
\[
 \operatorname{tr}(CQ)/n\ge\eta^3/2,\quad
 \|Q\|_{\infty\to\infty}\le D,\quad
 \|Q\|_{s\to s'}\le C_s^2 .
\]
The loss in (3) is at most \(2D^{-p/8}\). Compression preserves both
kinds of positivity. Interpolation from these endpoints gives
\(\|Q\|_{r\to\rho r}\le C_s^2 D\) for \(r\ge2\), enlarging \(C_s\)
to be at least one. For \(r_k=2\rho^k\),
\[
 \|Q^k\|_{2\to\infty}\le n^{1/r_k}(C_s^2D)^k,\qquad
       0\le(Q^{2k})_{xy}\le n^{-1+2/r_k}(C_s^2D)^{2k}.
\]
In the second bound the Euclidean norm of every row of \(Q^k\) is
at most \(n^{-1/2}\|Q^k\|_{2\to\infty}\). Diagonalize \(Q\) in an
orthonormal basis; the diagonal of \(C/n\) in that basis is a
probability vector. Scalar Jensen and entrywise nonnegativity give
\[
 (\eta^3/2)^{2k}\le \operatorname{tr}(CQ^{2k})/n
        \le n^{2/r_k}(C_s^2 D)^{2k}\mathbb E P(\lambda-\lambda').
\]
Choose \(s\) in terms of \(p\), and
\(k=1+\lceil\log_\rho(1+L/H)\rceil\). This proves (1).

## 4. Up to seven independently retuned slots

There is a stronger form in which a frequency is **not** a common
reading on four roots. Write the same equality as
\(\sum_{j=1}^8\epsilon_j f(x_j)=0\), \(\epsilon_j=\pm1\).
For each index \(i\) let \(g_{i,j}:A\to\mathbb C\) have modulus one.
Suppose the response
\[
 \left|T^{-1}\sum_\omega c_\omega\prod_{j=1}^8
                          g_{i,j}(x_j)^{\epsilon_j}\right|\ge\eta
                                                                    \tag{4}
\]
throughout the family. Suppose **one slot is fixed** across \(i\);
absorb it in the mask. All the other seven may use independent
readings and phases. Then for any one of these slots \(j\), for
every probability law on the family (or a finite subfamily),
\[
       \mathbb E_{i,i'}\left|n^{-1}\sum_x
             g_{i,j}(x)\overline{g_{i',j}(x)}\right|^2
                            \ge \exp[-C_p H\log(2+L/H)].             \tag{5}
\]
Consequently (2) in its pair-correlation form holds in each slot
and can be used successively on the subfamilies so obtained.

Indeed repeat the Gram step in §2, taking absolute values of the
unmarked cross expectations after the square. For \(h_l=
g_{i,l}\overline{g_{i',l}}\) and designated fixed slot 8 the
absolute cross expectation is at most
\[
  T^{-1}\int |F| \prod_{l=1}^7|F_{h_l}|
      \le \left(T^{-1}\int |F|^6|F_{h_j}|^2\right)^{1/6}.
\]
Use the displayed mixed factor with weight \(1/6\), the eighth
moment of \(F_{h_j}\) with weight \(1/12\), and the other six eighth
moments with weight \(1/8\) each. The latter seven moments are
all at most \(T\). Thus (3) holds with \(\eta^{12}\) instead of
\(\eta^3\), now using
\(C_{xy}=|\mathbb E_i g_{i,j}(x)\overline{g_{i,j}(y)}|^2\).
The same compression and trace proof applies with changed constants.
This handles unbalanced functions on the four original source
positions as well. One can first multiply all eight slot functions
by a common \(e(t_i f(x))\), since this does not change (4). Without
a qualification, dropping the fixed slot entirely would be wrong:
those common twists alone can give response one for every \(t_i\).

Even testing just the **ratio between two positions on the same
root** cannot universally replace the fixed-slot condition.
Here is an obstruction for general phases, also without a marking.
Suppose two chosen positions \(j,l\) have distinct letters on a
positive proportion of the octets. Choose a two-coloring \(B,B^c\)
so \(x_j\in B,x_l\in B^c\) on a fixed positive proportion \(c\),
by random coloring. For example, in the cubic setting with
\(T\gg n^5,\ M\le n^{O(1)}\), choose opposite positions: the
equal-letter count is \(nT_6\le n\sqrt{T_4T}=o(T)\) by the usual
fourth moment bound.
Take an injection \(h:A\to\mathbb Z/q\). For \(i\bmod q\) put
\[
   g_{i,j}(x)=e(i h(x)1_{B^c}(x)/q),\quad
   g_{i,l}(x)=e(-i h(x)1_B(x)/q),
\]
and the other six phases equal to one. With \(c_\omega=1\),
averaging the response over \(i\) gives the mass at frequency zero,
at least \(c\). Thus for \(\gg_c q\) indices \(i\) in a set \(I\)
the real part is \(\ge c/2\). Yet \(g_{i,j}/g_{i,l}=e(ih/q)\),
whose independent-root Gram average on \(I\) is at most
\(q/(n|I|)\) by orthogonality and injectivity. Multiplying all
slots by the same \(e(t_i f)\) leaves both conclusions unchanged.
This example is about arbitrary phases, not bounded degree
polynomials in the roots.

## 5. A separate exact weighted version

As in [the operator comparison, §4](original-balanced-octet-return-operator.md),
put \(\beta=8/p\) and take a nonnegative extension maximizer \(w\)
on the unit \(\ell^\beta\) sphere (counting norm). In all octet
expectations use mass \(\prod_i w_{x_i}/T_w\) instead. Write
\(\sigma_x=w_x^\beta\) and restrict to the positive support.
Define
\[
 \pi_{xy}=\frac{w_x w_y}{T_w}\int |F_w|^6 e(v(f(x)-f(y)))\,dv,\qquad
 Q_{xy}=\pi_{xy}/\sigma_x,\qquad
 P_\sigma(\lambda)=|\sum_x \sigma_x\lambda(Y_x)|^2 .
\]
The Euler equations on the positive support give
\(\sum_y\pi_{xy}=\sigma_x\). Indeed differentiation of \(T_w\) in
the \(x\)-th coefficient gives \(8\int |F_w|^6\overline{F_w}e(vf(x))\)
(the integral is real), and multiplication by \(w_x\) and summation
determine the multiplier. Thus \(Q\) is self-adjoint, positive
semidefinite and Markov in \(L^2(\sigma)\), and
\(\|Q\|_{L^\beta\to L^{\beta'}}\le1\) by extremality applied to
\(w_xa_x,w_xb_x\) and Hölder. Interpolating now gives
\(\|Q^k\|_{2\to r_k}\le1\) with \(r_k=2(\beta'/\beta)^k\).
In the orthonormal point basis the matrix of \(Q^{2k}\) is
entrywise bounded by
\(\sqrt{\sigma_x\sigma_y}(\sigma_x\sigma_y)^{-1/r_k}\):
use the point evaluation cost \(\sigma_x^{-1/r_k}\) on \(Q^k\)
and take inner products of the corresponding rows.

The matrix with entries \(\sqrt{\sigma_x\sigma_y}C_{xy}\) in that
basis is positive semidefinite of trace one. Using the weighted
version of (3), Jensen as before and then Hölder yields
\[
 \eta^{6k}\le
 \sum_{x,y}\sigma_x\sigma_y C_{xy}(\sigma_x\sigma_y)^{-1/r_k}
 \le n^{2/r_k}\big(\mathbb E P_\sigma(\lambda-\lambda')\big)^{1-1/r_k}.
\]
Here \(0\le C_{xy}\le1\) and
\(\mathbb E_{\sigma\times\sigma}(\sigma_x\sigma_y)^{-1}\le n^2\).
There is no minimum-atom hypothesis. This also gives (1)–(2) for
the weighted objects, not an assertion that the two octet laws coincide.
