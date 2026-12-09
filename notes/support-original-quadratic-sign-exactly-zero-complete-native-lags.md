# The true quadratic diagnostic can vanish on a complete ordinary lag at arbitrarily large original primes

This gives an exact boundary case for the [original quadratic sign diagnostic](https://github.com/Su-long-ai/math/blob/a045099c/checkpoints/original-one-odd-square-clock-native-quadratic-diagnostic.md). It is not the complementary port or a new choice of edge sign. There are arbitrarily large actual \(p\mid t\) for which the *entire eight-distinct-root stock at the chosen nonzero exact integer lag* has unweighted old sum 32, but \(\sum\chi_p(H'I)=0\) exactly, even after either value of the previously allowed true target bit \(\chi_p(ks)\) is fixed. The same holds for \(\sum\chi_p(H'H_c)\). The palette has eight elements: this rules out a universal local positivity or relabeling argument, **not** a surplus theorem for growing \(n\), a global adaptive source gauge, or a genuinely excess-specific old weight. The unrestricted eighth moment remains open.

Take \(f(z)=z^3\) and the translated raw palette \(T+\{\pm11,\pm23,\pm5,\pm25\}\). With slot order \((a,y,b,v)\) the offset rows
\[
        X=(11,5,-5,-23),\qquad Y=(25,-11,23,-25)
\]
have the same signed exact cubic lag after translation, namely \(t(T)=-36T^2+1800T-10836=-36(T-7)(T-43)\). One way to find the example is the equal-squares identity \(11^2+23^2=5^2+25^2\), which makes the signed power sums through degree three of the two corresponding symmetric four-sets equal. Independently swap the two positive entries \(a,v\) and independently the two negative entries \(y,b\). This gives four rows of each type. In fact they are the **complete lag** for all sufficiently large \(T\), including the search over quadruples with repetition: the [exhaustive exact certificate](https://github.com/Su-long-ai/math/blob/cc4eb4cc2ef07ab02c4cc9543c4b77eb5cc19cdb/experiments/check_original_quadratic_zero_complete_lag_progression.js) checks all \(8^4\) integer offset quadruples and compares the three polynomial coefficients. Precisely these eight rows agree identically; any other polynomial of degree at most two agrees at no more than two \(T\)'s. Thus one avoids only a finite set of translations. Within one type the rows all use the same four roots, while distinct types have disjoint roots. Hence the full clean ordered stock has exactly \(2\cdot4\cdot4=32\) edges.

For a row let \(B=b-a,u=v-y,j=a-y,k=b-v,g=f(b)-f(a)\). In the notation of the cited diagnostic,
\[
   H(x,z)=(g_z-g_x)(B_xu_x-B_zu_z)/((B_z-B_x)(u_z-u_x)),\qquad
   H_c(x,z)=H(\sigma x,\sigma z),
\]
where \(\sigma\) exchanges the two negative entries; the second equality uses the literal complementary formula. On the true unit chart \(\chi_p(H'I)=\chi_p(k_x k_z)\chi_p(H'H_c)\). Evaluate all four-by-four orientations using the *fixed integer* residues at \(T=43\) and \(p_0=167\). The sign of a nonzero rational product is the sign of its numerator times denominator under the quadratic character. Every denominator, \(H',H_c,I\), and all raw signed scores used are live: the sixteen \(\pm(43+a)^3\) are distinct modulo 167. Directly the certificate obtains

| native target bit \(\chi_p(k_xk_z)\) | true directed edges | sum of \(\chi_p(H'H_c)\) | sum of \(\chi_p(H'I)\) |
|---|---:|---:|---:|
| \(+1\) | 16 | 0 | 0 |
| \(-1\) | 16 | 0 | 0 |

To realize this at an actual nonzero integer lag for arbitrarily large original primes, take
\[
     M_0=1115586078750976133784,\quad p\equiv167\pmod{M_0},\qquad T=43+p .
\]
Here \(M_0=8\cdot3\cdot7\cdot19\cdot79\cdot89\cdot193\cdot257\cdot659\cdot1087\cdot1399\). The same exact certificate independently factors the products occurring in both true quadratic readings on every directed edge and obtains precisely those odd primes among their squarefree supports. The signs of negative factors and the symbol at 2 are fixed by \(p\bmod8\); quadratic reciprocity fixes the remaining symbols by \(p\bmod 4\ell\) for each odd \(\ell\) on that list. Exclude finitely many divisors of the original nonzero integer factors and signed-score differences. Every remaining prime in this progression gives exactly the same table, since \(T\equiv43\bmod p\). The class is coprime to \(M_0\); [Dirichlet's original arithmetic-progression theorem (1837; translated version 2)](https://arxiv.org/abs/0808.1408v2) gives arbitrarily large such primes. The lag is \(-36p(p+36)\ne0\), so the tested prime really divides the unchanged integer lag, not a virtual or independently selected modulus. If desired, finitely many such primes can all divide the same genuine lag by taking \(T\equiv43\) modulo their product while avoiding the finite bad translations. This does not make one occurrence into many independent octets.

The zero diagnostic survives selecting any allowed class by \(p\bmod4\) or true target bit in this example. It says nothing against a proof using other substantive physical information coupled to a super-\(n^5\) excess, and in particular it does not assert cancellation for general old weights or palettes.
