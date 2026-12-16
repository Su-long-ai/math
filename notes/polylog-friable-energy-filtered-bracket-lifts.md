# Discarding the middle of a bracket lift without losing the real gap

16 December 2026 UTC. **Conditional obstruction on a large true row,
not an upper bound for its size.** The
[full-height obstruction](polylog-friable-energy-adelic-bracket-height.md)
needed a small simultaneous integral lift on *every* middle-layer
mask. Here one can ignore arbitrarily large coefficients on a whole
central band, even one containing an exponentially close to full
fraction of all masks. The proof is an integer weight filter
followed by conjugation and a highest surviving shell argument.
It uses neither a denominator bound for orthogonal projectors nor
the assumption that filtering preserves the singlet space.

## 1. Height only on two caps

Use the [regular true clumps](polylog-friable-energy-regular-marker-sampling.md#1-more-economical-regular-sampling),
with \(k=2m\asymp L^\alpha\), any fixed \(\alpha>1/2\);
take **even** \(m\). Thus \(x_i+y_i=h,\ L=\log h,\)
\(x_i=c_x a_i,\ y_i=c_y b_i\asymp h,\ x_i\asymp h\),
with squarefree private variables on opposite fixed palettes up
to \(Y=O(L^{3/2})\), and \((x_i,y_i)=1\). Put \(A\) equal to
the upper clump, \(B=A^c\), each of size \(m\). Let
\(u_+>u_-\) be anchors amongst \(u_i=x_i/h\) in the respective
clumps, with gap \(\Delta=u_+-u_-\) and
\[
 |u_i-u_\pm|\le\Delta h^{-\rho}\quad(i\in A,B\text{ respectively}),
 \qquad \rho\asymp_\lambda(\log L)^{-3}.
\]
Use middle masks \(|S|=m\) and the quantities
\[
 \begin{split}
 q(S)&=|S\cap A|-m/2,\qquad
 M_S=\prod_{i\in S}x_i\prod_{i\notin S}y_i,\\
 \mathcal A&=(c_xc_y)^m\prod_p p^{\lfloor n_p/2\rfloor},
 \qquad J_p=\{i:p\mid a_i b_i\},\quad n_p=|J_p|,\\
 D_S&=\prod_p p^{\lfloor |2|S\cap J_p|-n_p|/2\rfloor},
 \qquad D'_S=D_S/(D_S,D_A).
 \end{split}                                                    \tag{1}
\]
Only variable primes occur in the products over \(p\). Recall
\(\log_h D_A=o(k)\) and
\(\max\log_h D'_S=o(\rho k)\). Let \(c\) be an arbitrary
integer linear combination of perfect-matching bracket products,
in its coefficient coordinates \(c_S\).

Fix \(1\le a\le m/2\), put \(d=2a-1\), and define
\[
 H_a=\max(1,\max_{|q(S)|\ge a}|c_S|),\qquad t=\log_h H_a .
\]
Assume **only on these two caps** that \(D'_S\mid c_S\).
No size or divisibility requirement is imposed on \(|q(S)|<a\).
With a sufficiently large constant \(C\) put
\[
 E=C(k\log(2k)+Y)/L+2,\qquad e=t+\log_h D_A+E.
\]
Then
\[
 \boxed{\quad 2|q(S)|>d+e+(t+E)/\rho\quad\Longrightarrow
                      c_S=0 .\quad}                            \tag{2}
\]
In particular if \(a=m/2-r\), \(r\asymp k\), \(a\ge1\), and
\(c_A\ne0\), then
\[
                     t\ge(2-o(1))\,\rho r .                   \tag{3}
\]
For instance, it now suffices for a contradiction to construct a
small lift through the anchor controlling just the masks obtained
from the anchor (or its complement) by at most \(\lfloor m/10\rfloor\)
exchanges. There are no middle-band tests in this sufficient
condition. Such a lift is **not** constructed here.

## 2. The filter, and vanishing before changing charts

Write \(P\) for the bracket polynomial and \(F(v)=(v+a-1)_{\underline d}\),
where the underline denotes a falling factorial. Let \(P_F\)
multiply the coefficient of mask \(S\) by \(F(q(S))\).
Thus the unwanted middle band is killed exactly. This polynomial
is obtained by applying \(F(\Theta-m/2)\) and setting \(z=1\),
where \(\Theta=z\,d/dz\) and all first coordinates in \(A\)
have been scaled by \(z\). Equivalently its multiplier is a
polynomial of degree \(d\) in membership bits. In particular it
is an integral linear combination of pinning at most \(d\) slots
to their first components in \(P\).

Every partial sum at the true inputs with \(j\) further pinned
memberships or nonmemberships is divisible by \(h^{m-d-j}\)
when \(d+j\le m\): in each bracket product at least that many
brackets stay untouched. Multiplying by \(D_A\), each monomial is
also divisible by \(\mathcal A\), which is coprime to \(h\).
Indeed \(D_A D'_S\) is a multiple of \(D_S\), and (1) gives
\(\mathcal A\mid D_S M_S\). We have
\(\log\mathcal A\ge kL-O(k+Y)\), by the fixed factors and the
rounding loss on variable primes. The absolute sum after this
multiplication is at most
\[
                 D_A H_a h^k\exp(O(k\log(2k))).
\]
Consequently all evaluations with \(j\le m-d-e\) further pins
vanish. As every true component is nonzero, testing both choices
of membership suffices for arbitrary substitutions at those
slots, by multilinearity. Divide all true inputs by \(h\).

## 3. Conjugation without a gap loss

Let \(T\) have columns \((u_+,1-u_+)^t,(u_-,1-u_-)^t\), so
\(\det T=\Delta\). Define
\[
          Q(Z)=\Delta^{-(m-d)}P_F((T Z_i)_i).
\]
The true inputs in this chart differ from \(e_1\) on \(A\)
and \(e_2\) on \(B\) in each coordinate by at most \(h^{-\rho}\).
The vanishing with substitutions is unchanged. Crucially
\[
                    \|Q\|_\infty
                  \le H_a\exp(O(k\log(2k)))                     \tag{4}
\]
for the coefficient norm, even for tiny \(\Delta\). To see this,
write \(T=T_0+\Delta T_1\), with \(T_0\) having both columns
equal to \((u_-,1-u_-)^t\) and \(T_1\) bounded entrywise by 1.
In the multilinear expansion every term with fewer than \(m-d\)
occurrences of \(T_1\) vanishes: in each of the at-most-\(d\)-pin
descriptions of the filter some bracket still receives two
proportional inputs. Bound all other terms using the *ordinary*
coefficients of \(P_F\), not the initial bracket expansion.
This proves (4).

If \(j=q(S)\ge a\), its distance from \(A\) in individual slots
is \(m-2j\). In evaluating \(Q\) at the standard basis mask
\(S\), pin these slots first, then Taylor-expand the others
around the transformed true inputs. By Section 2 every nonzero
term must use more than \(2j-d-e\) errors. For \(2j>d+e\) this gives
\[
               |Q_S|\le H_a\exp(O(k\log(2k)))
                               h^{-\rho(2j-d-e)}.              \tag{5}
\]
A coefficient bound after the change of chart alone is not yet
an integer bound: the next step recovers the original coordinate.

## 4. Recovering a highest surviving shell

Suppose \(j\ge a\) is the largest positive weight with some
\(c_S\ne0\). Write \(r=m/2-j\) in this section, and fix a set
\(J\subset B\) of size \(r\). Put
\(C_I=c_{(A\setminus I)\cup J}\) for \(|I|=r,\ I\subset A\).
For every \(I_0\subset A\) of size \(r-1\) we have
\[
                        \sum_{I\supset I_0}C_I=0.             \tag{6}
\]
Indeed in a bracket product the sum of coefficients **contained**
in any specified \((m+1)\)-set is zero: either no transversal
occurs or exactly one arc has both choices and they cancel.
Use the set \((A\setminus I_0)\cup J\); removing a slot of \(J\)
would give the absent higher shell. Summing (6) gives the same
zero for every smaller \(I_0\). In particular, for fixed \(I\),
\[
       \sum_{|I\setminus I'|=\ell} C_{I'}
                         =(-1)^\ell\binom r\ell C_I.          \tag{7}
\]
This follows by expanding
\(\sum_{I'} C_{I'}(1+z)^{|I\cap I'|}=C_I z^r\).
The case \(r=0\) just uses (7) at \(\ell=0\).

Put \(G=T^{-1}\operatorname{diag}(z,1)T\). Scaling first
coordinates in \(A\) after the \(T\)-substitution is equivalent
to applying \(G\) just in \(A\), followed by \(T\) everywhere.
The latter contributes \(\Delta^m\), since the unfiltered
polynomial is a sum of bracket products. For the coefficient
at \(S=(A\setminus I)\cup J\), the fixed \(B\) mask forces
the same original shell. By (7) the coefficient from the
\(A\) substitution is
\[
 C_I\sum_{\ell=0}^r(-1)^\ell\binom r\ell
       G_{11}^{m-r-\ell}G_{22}^{r-\ell}(G_{12}G_{21})^\ell
       = C_I\,z^r G_{11}^{2j}.
\]
Now \(G_{11}=(P_+z-P_-)/\Delta\), where
\(P_+=u_+(1-u_-)\), \(P_-=u_-(1-u_+)\);
\(P_+-P_-=\Delta\), \(P_+\gg1\). Applying the filter shows
\[
 \frac{Q_S}{C_I}=
  \Delta^{d-2j}\left.
      F(\Theta-j)(P_+ z-P_-)^{2j}\right|_{z=1}                \tag{8}
\]
whenever \(C_I\ne0\).

This scalar is positive and at least \((2j)_{\underline d}P_-^d\).
For a direct check, set \(n=2j\) and expand
\(P_+^\ell=(P_-+\Delta)^\ell\) in the binomial expression
on the right of (8) before normalization. The coefficient of
\(\Delta^b P_-^{n-b}\) is
\[
       \binom nb\,(\nabla^{n-b}F)(b-j),
       \qquad \nabla F(x)=F(x+1)-F(x).
\]
It is zero if \(n-b>d\), and otherwise equals
\(\binom nb(d)_{\underline{n-b}}
 (b-j+a-1)_{\underline{d-n+b}}\).
All such terms are nonnegative because \(j\ge a\):
the last factor is a falling factorial whose argument minus
its order is \(j-a\). After normalization the \(b=n-d\) term
alone gives \((n)_{\underline d}P_-^d\), with \(P_-\gg1\)
by dyadic comparability.

It follows that \(|Q_S|\ge\exp(-O(k))\) for every nonzero
integer \(C_I\) on the highest surviving shell. Combining
with (5), increasing \(C\) in \(E\), and using the complementary
symmetry \(c_{S^c}=(-1)^m c_S\) proves (2). Taking \(S=A\)
and using \(\log_h D_A=o(k)\), \(E=o(\rho k)\) yields (3).

## 5. Difference from a direct single-shell extraction

Extracting a single magnetic weight by a free relative torus
can lose the entire pin surplus. Here the polynomial has degree
\(2a-1\), but the highest surviving shell may be much farther
out than \(a\). The transformed filtered polynomial is *not*
assumed invariant. The rank-one specialization in (4) prevents
a spurious inverse power of the clump gap, and (7) uses only
an actual highest surviving shell. A bound on the separate
coordinate ideals, or many small vectors supported away from
the outermost masks, still does not produce the required lift.

[Finite replay](../experiments/polylog_friable_filtered_bracket_lifts.py)
checks the untouched-bracket power at the true integer inputs, all
lower gap coefficients in sampled charts, the shell convolution,
and positivity by exact integer arithmetic. The finite inputs
test identities, not the asymptotic existence or nonexistence of
a large smooth row.
